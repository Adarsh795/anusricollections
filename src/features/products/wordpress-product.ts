import { BEADS_ENDPOINT, DRESSES_ENDPOINT, FABRICS_ENDPOINT, SAREES_ENDPOINT } from "@/lib/config";
import type { ProductListing } from "@/lib/wordpress/get-wordpress-product-page";
import type { BoutiqueProduct } from "./components/boutique-product-card";

import { collectionCategories, type ProductCollection } from "./products";

export function toBoutiqueProduct(product: ProductListing, collection: ProductCollection): BoutiqueProduct {
  const category = collectionCategories[collection];
  return {
    id: `wp:${category.toLowerCase()}:${product.id}`,
    href: `/${collection}/${product.slug}`,
    title: product.title,
    category,
    priceUnit: collection === "fabrics" ? "meter" : undefined,
    price: product.price ?? "Price on request",
    image: product.primaryImage?.url ?? "/product-image-unavailable.svg",
    srcSet:product.primaryImage?.srcSet, imageAlt: product.primaryImage?.alt || product.title,
  };
}

export const productEndpoints = {
  sarees: SAREES_ENDPOINT,
  beads: BEADS_ENDPOINT,
  dresses: DRESSES_ENDPOINT,
  fabrics: FABRICS_ENDPOINT,
} satisfies Record<ProductCollection, string>;
