import {
  WP_COLORS_ENDPOINT,
  WP_DRESS_CATEGORIES_ENDPOINT,
  WP_MATERIALS_ENDPOINT,
  WP_SAREE_CATEGORIES_ENDPOINT,
} from "@/lib/config";
import {
  parseCatalogFilter,
  type FilterCollection,
} from "../filters/catalog-filters";

const taxonomies: Record<
  FilterCollection,
  Record<string, string | undefined>
> = {
  sarees: { category: WP_SAREE_CATEGORIES_ENDPOINT, color: WP_COLORS_ENDPOINT },
  dresses: {
    category: WP_DRESS_CATEGORIES_ENDPOINT,
    color: WP_COLORS_ENDPOINT,
    material: WP_MATERIALS_ENDPOINT,
  },
  fabrics: { color: WP_COLORS_ENDPOINT, material: WP_MATERIALS_ENDPOINT },
};

export function catalogRequest(
  endpoint: string,
  collection: FilterCollection,
  filters: string[],
) {
  const url = new URL(endpoint);
  const terms = new Map<string, Set<string>>();
  for (const value of new Set(filters)) {
    const filter = parseCatalogFilter(collection, value);
    if (!filter) continue;
    const taxonomy = taxonomies[collection][filter.group];
    if (!taxonomy) continue;
    const ids = terms.get(taxonomy) ?? new Set<string>();
    ids.add(filter.id);
    terms.set(taxonomy, ids);
  }
  for (const [taxonomy, ids] of terms)
    url.searchParams.set(taxonomy, [...ids].sort().join(","));
  return url.href;
}
