import { CatalogPending } from "@/components/skeleton/catalog-results-skeleton";
import { createFileRoute, getRouteApi } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { loadCatalog } from "@/features/products/loaders";
import { validateCatalog } from "@/features/products/catalog/catalog-query";
import { FilteredCatalog } from "@/features/products/catalog/filtered-catalog";

function DressesPage() {
  const colors = getRouteApi("/_filters").useLoaderData();
  const materials = getRouteApi("/_filters/_materials").useLoaderData();
  const categories = getRouteApi(
    "/_filters/_materials/dresses",
  ).useLoaderData();
  const data = Route.useLoaderData();

  return (
    <FilteredCatalog
      data={data}
      terms={{ colors, materials, dresses: categories }}
      collection="dresses"
    />
  );
}

export const Route = createFileRoute("/_filters/_materials/dresses/")({
  head: () =>
    pageHead(
      "/dresses",
      "Dresses & Dress Materials in Hyderabad | ANUSRI Collections",
      "Explore ethnic dresses, kurta sets, Anarkalis, kurtis and dress materials at ANUSRI Collections in Hyderabad. View styles online and enquire on WhatsApp.",
    ),
  validateSearch: (input: Record<string, unknown>) =>
    validateCatalog("dresses", input),
  loaderDeps: ({ search: { filter, page, sort } }) => ({ filter, page, sort }),
  loader: ({ abortController, deps }) =>
    loadCatalog("dresses", deps, abortController.signal),
  pendingComponent: CatalogPending,
  component: DressesPage,
});
