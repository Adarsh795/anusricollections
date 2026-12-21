import { fetchWordPressPages } from "@/lib/wordpress/fetch-wordpress-pages";
import { WordPressHttpError } from "@/lib/wordpress/fetch-wordpress-json";
import { z } from "zod";
import {
  getWordPressProductPage,
  productSchema,
  productFields,
  resolveProductImages,
  validProducts,
  wordpressProductPageSize,
} from "@/lib/wordpress/get-wordpress-product-page";
import type { CatalogQuery } from "./catalog-query";
import { catalogRequest } from "./catalog-request";
import type { FilterCollection } from "../filters/catalog-filters";

const invalidPage = { success: false, result: [], invalidPage: true } as const;

const datedProduct = productSchema.extend({
  date_gmt: z.iso.datetime({ local: true, offset: true }),
});
const datedProductsSchema = datedProduct.nullable().catch(null).array();
type PriceEntry = Pick<z.infer<typeof datedProduct>, "id" | "date_gmt" | "acf">;

async function fetchPriceProducts(
  endpoint: string,
  options: { signal?: AbortSignal; label: string; cache?: RequestCache },
) {
  const url = new URL(endpoint);
  url.searchParams.set("per_page", "100");
  url.searchParams.set("orderby", "id");
  url.searchParams.set("order", "asc");
  url.searchParams.set("_fields", `${productFields},date_gmt`);
  const entries = await fetchWordPressPages(
    url,
    (data) => datedProductsSchema.parse(data),
    options,
  );
  return validProducts(entries);
}

function selectPricePage<T extends PriceEntry>(
  matches: T[],
  sort: CatalogQuery["sort"],
  page: number,
) {
  const offset = (page - 1) * wordpressProductPageSize;
  if (offset >= matches.length) return [];

  const ordered = matches.toSorted((a, b) => {
    const left = a.acf?.price ?? null;
    const right = b.acf?.price ?? null;
    if (sort !== "newest" && left !== right) {
      if (left === null) return 1;
      if (right === null) return -1;
      return sort === "price-asc" ? left - right : right - left;
    }
    return b.date_gmt.localeCompare(a.date_gmt) || b.id - a.id;
  });
  return ordered.slice(offset, offset + wordpressProductPageSize);
}

export async function getSortedProductPage(
  endpoint: string,
  page: number,
  sort: CatalogQuery["sort"],
  selection?: {
    collection: FilterCollection;
    filters: string[];
  },
  signal?: AbortSignal,
) {
  try {
    if (!Number.isSafeInteger(page) || page < 1)
      throw new Error("Invalid page");
    const catalogEndpoint = selection
      ? catalogRequest(endpoint, selection.collection, selection.filters)
      : endpoint;
    const url = new URL(catalogEndpoint);

    if (sort !== "newest") {
      const products = await fetchPriceProducts(catalogEndpoint, {
        label: "Price listings",
        signal,
      });
      signal?.throwIfAborted();
      const posts = selectPricePage(products, sort, page);
      if (!posts.length && page > 1) return invalidPage;
      return {
        success: true,
        result: await resolveProductImages(posts, signal),
        total: products.length,
        totalPages: Math.ceil(products.length / wordpressProductPageSize),
      } as const;
    }
    url.searchParams.set("page", String(page));
    const { products, total, totalPages } = await getWordPressProductPage(
      url,
      signal,
    );
    if (page > 1 && page > totalPages) {
      return invalidPage;
    }
    return { success: true, result: products, total, totalPages } as const;
  } catch (error) {
    if (
      page > 1 &&
      error instanceof WordPressHttpError &&
      error.status === 400 &&
      error.code === "rest_post_invalid_page_number"
    ) {
      return invalidPage;
    }
    throw error;
  }
}
