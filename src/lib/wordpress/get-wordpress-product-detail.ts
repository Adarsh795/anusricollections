import { fetchWordPressJson } from "./fetch-wordpress-json";
import {
  getProductImages,
  postsSchema,
  productFields,
  toProductListing,
} from "./get-wordpress-product-page";

const detailFields = `${productFields},acf.image_2,acf.image_3,acf.image_4`;

export async function getProductDetailBySlug(
  endpoint: string,
  slug: string,
  signal?: AbortSignal,
) {
  if (!slug.trim()) return null;
  const url = new URL(endpoint);
  url.searchParams.set("slug", slug);
  url.searchParams.set("per_page", "1");
  url.searchParams.set("_fields", detailFields);
  const { data } = await fetchWordPressJson(url, {
    signal,
    label: "Product detail",
  });
  const [post] = postsSchema.parse(data);
  if (!post) return null;

  const acf = post.acf;
  const imageIds = new Set(
    [acf?.primary_image, acf?.image_2, acf?.image_3, acf?.image_4].filter(
      (id) => id != null,
    ),
  );
  const images = await getProductImages(imageIds, signal);
  const orderedImages = Array.from(imageIds).flatMap((id) => {
    const image = images.get(id);
    return image ? [image] : [];
  });
  return {
    ...toProductListing(post, images),
    primaryImage: orderedImages[0] ?? null,
    gallery: orderedImages.map((image) => ({
      id: String(image.id),
      src: image.url,
      srcSet: image.srcSet,
      alt: image.alt,
    })),
  };
}
