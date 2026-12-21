import { catalogTitles } from "../products";
import { RelatedCollections } from "../components/discover-more-collections";
import type { FilterCollection } from "../filters/catalog-filters";
import {
  CollectionFilters,
  type FilterTerms,
} from "../filters/collection-filters";
import { CatalogResults, type CatalogData } from "./catalog-results";
import * as ProductCatalog from "./product-catalog";

export function FilteredCatalog({
  collection,
  data,
  terms,
}: {
  collection: FilterCollection;
  data: CatalogData;
  terms: FilterTerms;
}) {
  return (
    <ProductCatalog.Root>
      <ProductCatalog.Title>{catalogTitles[collection]}</ProductCatalog.Title>
      <ProductCatalog.Content>
        <CollectionFilters terms={terms} collection={collection} />
        <CatalogResults data={data} collection={collection} />
      </ProductCatalog.Content>
      <RelatedCollections current={collection} />
    </ProductCatalog.Root>
  );
}
