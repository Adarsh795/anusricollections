import { redirect, notFound } from "@tanstack/react-router";
import { getProductDetailBySlug } from "@/lib/wordpress/get-wordpress-product-detail";
import { getTaxonomyTerms } from "@/lib/wordpress/get-taxonomy-terms";
import {
  COLORS_ENDPOINT,
  MATERIALS_ENDPOINT,
  SAREE_CATEGORIES_ENDPOINT,
  DRESS_CATEGORIES_ENDPOINT,
} from "@/lib/config";
import { getSortedProductPage } from "./catalog/get-sorted-product-page";
import { productEndpoints, toBoutiqueProduct } from "./wordpress-product";
import type { ProductCollection } from "./products";
import { type CatalogQuery } from "./catalog/catalog-query";

const endpoints = {
  colors: COLORS_ENDPOINT,
  materials: MATERIALS_ENDPOINT,
  sarees: SAREE_CATEGORIES_ENDPOINT,
  dresses: DRESS_CATEGORIES_ENDPOINT,
};

export const taxonomyCache = { staleTime: 30 * 60_000, gcTime: 60 * 60_000 };

export function loadTerms(name: keyof typeof endpoints, signal: AbortSignal) {
  return getTaxonomyTerms(endpoints[name], name, name === "colors", signal);
}

export async function loadDetail(
  collection: ProductCollection,
  slug: string,
  signal: AbortSignal,
) {
  if (!slug.trim() || /[\\/?#\s]/u.test(slug)) throw notFound();
  const detail = await getProductDetailBySlug(
    productEndpoints[collection],
    slug,
    signal,
  );
  if (!detail) throw notFound();
  return {
    product: toBoutiqueProduct(detail, collection),
    gallery: detail.gallery,
  };
}

export async function loadCatalog(
  collection: ProductCollection,
  query: CatalogQuery,
  signal: AbortSignal,
) {
  const { filter, page, sort } = query;
  const data = await getSortedProductPage(
    productEndpoints[collection],
    page,
    sort,
    collection === "beads" ? undefined : { collection, filters: filter },
    signal,
  );
  if (!data.success)
    throw redirect({
      to: `/${collection}`,
      search: (prev) => ({ ...prev, ...query, page: 1 }),
      replace: true,
    });
  return data;
}
