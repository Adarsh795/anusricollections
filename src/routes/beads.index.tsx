import { catalogTitles } from "@/features/products/products";
import { CatalogPending } from "@/components/skeleton/catalog-results-skeleton";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { loadCatalog } from "@/features/products/loaders";
import { validateCatalog } from "@/features/products/catalog/catalog-query";

import { CatalogResults } from "@/features/products/catalog/catalog-results";
import { RelatedCollections } from "@/features/products/components/discover-more-collections";
import * as ProductCatalog from "@/features/products/catalog/product-catalog";

function BeadsPage() {
  const collection = "beads";
  const data = Route.useLoaderData();
  return (
    <ProductCatalog.Root>
      <ProductCatalog.Title>{catalogTitles[collection]}</ProductCatalog.Title>
      <ProductCatalog.Content>
        <div className="col-span-full min-w-0">
          <CatalogResults data={data} collection={collection} />
        </div>
      </ProductCatalog.Content>
      <RelatedCollections current={collection} />
    </ProductCatalog.Root>
  );
}

export const Route = createFileRoute("/beads/")({
  head: () =>
    pageHead(
      "/beads",
      "Beads & Embellishments in Hyderabad | ANUSRI Collections",
      "Explore beads, pearl chains and decorative accents at ANUSRI Collections in Hyderabad. Browse our bead collection and enquire about available designs.",
    ),
  validateSearch: (input: Record<string, unknown>) =>
    validateCatalog("beads", input),
  loaderDeps: ({ search: { filter, page, sort } }) => ({ filter, page, sort }),
  loader: ({ abortController, deps }) =>
    loadCatalog("beads", deps, abortController.signal),
  pendingComponent: CatalogPending,
  component: BeadsPage,
});
