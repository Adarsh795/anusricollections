import type { ProductCollection } from "../products";
import { parseCatalogFilter } from "../filters/catalog-filters";
export type CatalogQuery = {
  filter: string[];
  sort: "price-asc" | "price-desc" | "newest";
  page: number;
};
export function legacyColor(value: string) {
  return /^color:[^:\d][^:]*$/u.test(value);
}
export function validateCatalog(
  collection: ProductCollection,
  input: Record<string, unknown>,
): CatalogQuery {
  const values = Array.isArray(input.filter) ? input.filter : [input.filter];
  const filter = values.filter(
    (v): v is string =>
      typeof v === "string" &&
      collection !== "beads" &&
      (!!parseCatalogFilter(collection, v) ||
        (collection === "fabrics" && legacyColor(v))),
  );
  const page =
    typeof input.page === "number" || typeof input.page === "string"
      ? Number(input.page)
      : 0;
  return {
    filter: [...new Set(filter)].sort(),
    sort:
      input.sort === "price-asc" || input.sort === "price-desc"
        ? input.sort
        : "newest",
    page:
      Number.isSafeInteger(page) &&
      page > 0 &&
      String(page) === String(input.page)
        ? page
        : 1,
  };
}
export function parseSearch(search: string) {
  const params = new URLSearchParams(search);
  return Object.fromEntries(
    [...new Set(params.keys())].map((k) => {
      const values = params.getAll(k);
      return [k, k === "filter" || values.length > 1 ? values : values[0]];
    }),
  );
}
export function stringifySearch(search: Record<string, unknown>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    if (
      (key === "page" && String(value) === "1") ||
      (key === "sort" && value === "newest")
    )
      continue;
    for (const item of Array.isArray(value) ? value : [value])
      if (item != null) params.append(key, String(item));
  }
  return params.size ? "?" + params : "";
}
