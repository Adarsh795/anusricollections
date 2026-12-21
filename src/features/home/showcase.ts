import {
  productEndpoints,
  toBoutiqueProduct,
} from "@/features/products/wordpress-product";
import type { ProductCollection } from "@/features/products/products";
import { fetchWordPressJson } from "@/lib/wordpress/fetch-wordpress-json";
import {
  productFields,
  resolveProducts,
} from "@/lib/wordpress/get-wordpress-product-page";

export const productCount = 4;

export async function getShowcaseProducts(
  collection: ProductCollection,
  signal?: AbortSignal,
) {
  const url = new URL(productEndpoints[collection]);
  url.searchParams.set("per_page", String(productCount));
  url.searchParams.set("orderby", "date");
  url.searchParams.set("order", collection === "beads" ? "desc" : "asc");
  url.searchParams.set("_fields", productFields);

  const { data } = await fetchWordPressJson(url, {
    signal,
    label: `Homepage ${collection}`,
  });
  const products = await resolveProducts(data, signal);
  return products.map((product) => toBoutiqueProduct(product, collection));
}
