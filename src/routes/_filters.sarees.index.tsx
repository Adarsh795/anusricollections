import { CatalogPending } from "@/components/skeleton/catalog-results-skeleton";
import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { loadCatalog } from "@/features/products/loaders";
import { validateCatalog } from "@/features/products/catalog/catalog-query";
import { FilteredCatalog } from "@/features/products/catalog/filtered-catalog";

function SareesPage() {
  const colors = getRouteApi("/_filters").useLoaderData();

  const categories = getRouteApi("/_filters/sarees").useLoaderData();
  const data = Route.useLoaderData();

  return (
    <FilteredCatalog
      data={data}
      terms={{ colors, sarees: categories }}
      collection="sarees"
    />
  );
}

export const Route = createFileRoute("/_filters/sarees/")({
  head: () =>
    pageHead(
      "/sarees",
      "Sarees in Hyderabad | ANUSRI Collections",
      "Browse silk, pattu, cotton and handloom sarees at ANUSRI Collections in Hyderabad. Discover beautiful styles online and enquire on WhatsApp or visit our boutique.",
    ),
  validateSearch: (input: Record<string, unknown>) =>
    validateCatalog("sarees", input),
  loaderDeps: ({ search: { filter, page, sort } }) => ({ filter, page, sort }),
  loader: ({ abortController, deps }) =>
    loadCatalog("sarees", deps, abortController.signal),
  pendingComponent: CatalogPending,
  component: SareesPage,
});
