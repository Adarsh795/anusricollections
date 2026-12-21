import type { TaxonomyTerm } from "@/lib/wordpress/get-taxonomy-terms";
import {
  createTermFilterGroup,
  type FilterCollection,
} from "./catalog-filters";
import * as Menu from "./catalog-filter-menu";
export type FilterTerms = { colors: TaxonomyTerm[] } & Partial<
  Record<"materials" | "sarees" | "dresses", TaxonomyTerm[]>
>;

const color = ["Color", "color", "colors"] as const;
const definitions = {
  sarees: [["Saree Type", "category", "sarees"], color],
  dresses: [
    ["Dress Type", "category", "dresses"],
    color,
    ["Material", "material", "materials"],
  ],
  fabrics: [["Fabrics Type", "material", "materials"], color],
} as const;
export function CollectionFilters({
  collection,
  terms,
}: {
  collection: FilterCollection;
  terms: FilterTerms;
}) {
  const fields = definitions[collection];
  const groups = fields.flatMap(([title, key, name]) => {
    const entries = terms[name];
    return entries?.length ? [createTermFilterGroup(title, key, entries)] : [];
  });
  return (
    <Menu.Layout collection={collection}>
      <Menu.Fields groups={groups} />
    </Menu.Layout>
  );
}
