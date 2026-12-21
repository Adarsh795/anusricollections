import * as z from "zod/mini";
import type { TaxonomyTerm } from "@/lib/wordpress/get-taxonomy-terms";
import type { ProductCollection } from "../products";

interface FilterOption {
  id: string;
  label: string;
  swatch?: string;
}

export interface CatalogFilterGroup {
  title: string;
  options: readonly FilterOption[];
}

export function createTermFilterGroup(
  title: string,
  key: "category" | "material" | "color",
  terms: readonly TaxonomyTerm[],
): CatalogFilterGroup {
  return {
    title,
    options: terms.map(({ id, name, acf }) => ({
      id: `${key}:${id}`,
      label: name,
      swatch: key === "color" ? acf?.hex_code : undefined,
    })),
  };
}

export type FilterCollection = Exclude<ProductCollection, "beads">;

const filterParts = z.tuple([
  z.enum(["category", "color", "material"]),
  z.string().check(z.regex(/^[1-9]\d*$/), z.refine(id => Number.isSafeInteger(Number(id)))),
]);

export function parseCatalogFilter(collection: FilterCollection, value: string) {
  const parsed = filterParts.safeParse(value.split(":"));
  if (!parsed.success) return;
  const [group, id] = parsed.data;
  if (group === "category" && collection === "fabrics") return;
  if (group === "material" && collection === "sarees") return;
  return { group, id } as const;
}
