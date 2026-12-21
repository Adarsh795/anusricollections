import { isWordPressMediaUrl } from "./media-url";
import { decodeHTMLStrict } from "entities/decode";
import { z } from "zod";
import {
  fetchWordPressJson,
  readPaginationHeader,
} from "./fetch-wordpress-json";
import { MEDIA_ENDPOINT, mediaOrigin } from "@/lib/config";

export const wordpressProductPageSize = 20;
export const productFields =
  "id,slug,title.rendered,acf.price,acf.primary_image";
const mediaBatchSize = 100;
const mediaConcurrency = 3;

const priceSchema = z
  .union([
    z.number(),
    z
      .string()
      .trim()
      .regex(/^\d+(?:\.\d+)?$/)
      .transform(Number),
  ])
  .pipe(z.number().nonnegative())
  .nullable()
  .catch(null);

const imageId = z.int().positive().nullish().catch(null);
const productAcfSchema = z
  .object({
    price: priceSchema,
    primary_image: imageId,
    image_2: imageId,
    image_3: imageId,
    image_4: imageId,
  })
  .or(z.tuple([]).transform(() => null))
  .nullish();

export const productSchema = z.object({
  id: z.number().int().positive(),
  slug: z
    .string()
    .trim()
    .regex(/^[^/\\?#\s]+$/u)
    .refine((slug) => slug !== "." && slug !== ".."),
  title: z.object({
    rendered: z
      .string()
      .transform((value) => decodeHTMLStrict(value))
      .pipe(z.string().trim().min(1)),
  }),
  acf: productAcfSchema,
});

type WordPressProduct = z.infer<typeof productSchema>;
export const postsSchema = productSchema.array();
const listingSchema = productSchema.nullable().catch(null).array();

const imageUrl = z
  .string()
  .refine((value) => isWordPressMediaUrl(value, mediaOrigin));

const mediaSchema = z.array(
  z.object({
    id: z.int().positive(),
    source_url: imageUrl.catch(""),
    alt_text: z.string().default(""),
    media_details: z
      .object({
        sizes: z
          .record(
            z.string(),
            z
              .object({
                source_url: imageUrl,
                width: z.int().positive().optional(),
                height: z.int().positive().optional(),
              })
              .catch({ source_url: "" }),
          )
          .or(z.tuple([]).transform(() => undefined))
          .nullish(),
      })
      .optional(),
  }),
);

interface ProductImage {
  id: number;
  url: string;
  alt: string;
  srcSet?: string;
}

export interface ProductListing {
  id: number;
  slug: string;
  title: string;
  price: number | null;
  primaryImage: ProductImage | null;
}

export async function getWordPressProductPage(
  requestUrl: URL,
  signal?: AbortSignal,
) {
  const url = new URL(requestUrl);
  url.searchParams.set("per_page", String(wordpressProductPageSize));
  url.searchParams.set("_fields", productFields);
  const { data, headers } = await fetchWordPressJson(url, {
    signal,
    label: "Product listing",
    cache: "no-store",
  });
  const total = readPaginationHeader(headers, "X-WP-Total");
  const totalPages = readPaginationHeader(headers, "X-WP-TotalPages");

  const products = await resolveProducts(data, signal);
  return { products, total, totalPages };
}

export async function resolveProducts(data: unknown, signal?: AbortSignal) {
  return resolveProductImages(validProducts(listingSchema.parse(data)), signal);
}

export function validProducts<T extends WordPressProduct>(
  entries: (T | null)[],
) {
  const posts = entries.filter((post) => post !== null);
  if (entries.length && !posts.length)
    throw new Error("No valid products in WordPress response");
  if (posts.length !== entries.length) {
    console.warn(
      "Skipped invalid WordPress products:",
      entries.length - posts.length,
    );
  }
  return posts;
}

export async function resolveProductImages(
  posts: WordPressProduct[],
  signal?: AbortSignal,
) {
  const imageIds = new Set(
    posts.flatMap((post) => post.acf?.primary_image ?? []),
  );
  const images = await getProductImages(imageIds, signal);
  return posts.map((post) => toProductListing(post, images));
}

export async function getProductImages(
  imageIds: Set<number>,
  signal?: AbortSignal,
) {
  const images = new Map<number, ProductImage>();
  const ids = [...imageIds].sort((a, b) => a - b);

  async function fetchBatch(start: number) {
    const batch = ids.slice(start, start + mediaBatchSize);
    const mediaUrl = new URL(MEDIA_ENDPOINT);
    mediaUrl.searchParams.set("include", batch.join(","));
    mediaUrl.searchParams.set("per_page", String(batch.length));
    mediaUrl.searchParams.set(
      "_fields",
      "id,source_url,alt_text,media_details",
    );

    signal?.throwIfAborted();
    const { data } = await fetchWordPressJson(mediaUrl, {
      label: "Product images",
      cache: "no-store",
      signal,
      parse: (value) => mediaSchema.parse(value),
    });
    return data;
  }

  for (
    let start = 0;
    start < ids.length;
    start += mediaBatchSize * mediaConcurrency
  ) {
    const length = Math.min(
      mediaConcurrency,
      Math.ceil((ids.length - start) / mediaBatchSize),
    );
    const batches = await Promise.all(
      Array.from({ length }, (_, i) => fetchBatch(start + i * mediaBatchSize)),
    );
    for (const item of batches.flat()) {
      const imageUrl =
        item.media_details?.sizes?.medium_large?.source_url || item.source_url;
      const variants = new Map<number, string>();
      for (const [name, variant] of Object.entries(
        item.media_details?.sizes ?? {},
      )) {
        if (
          variant.width &&
          variant.source_url &&
          [
            "medium",
            "medium_large",
            "large",
            "1536x1536",
            "2048x2048",
          ].includes(name)
        )
          variants.set(variant.width, variant.source_url);
      }
      if (imageUrl)
        images.set(item.id, {
          srcSet:
            [...variants].map(([w, url]) => url + " " + w + "w").join(", ") ||
            undefined,
          id: item.id,
          url: imageUrl,
          alt: item.alt_text,
        });
    }
  }
  signal?.throwIfAborted();

  return images;
}

export function toProductListing(
  { id, slug, title, acf }: WordPressProduct,
  images: ReadonlyMap<number, ProductImage>,
): ProductListing {
  const imageId = acf?.primary_image;
  return {
    id,
    slug,
    title: title.rendered,
    price: acf?.price ?? null,
    primaryImage: imageId ? (images.get(imageId) ?? null) : null,
  };
}
