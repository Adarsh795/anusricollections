import { CatalogPending } from "@/components/skeleton/catalog-results-skeleton";
import { createFileRoute, getRouteApi, Navigate } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";
import { loadCatalog } from "@/features/products/loaders";
import {
  legacyColor,
  validateCatalog,
} from "@/features/products/catalog/catalog-query";
import { FilteredCatalog } from "@/features/products/catalog/filtered-catalog";

function FabricsPage() {
  const colors = getRouteApi("/_filters").useLoaderData();
  const materials = getRouteApi("/_filters/_materials").useLoaderData();

  const data = Route.useLoaderData();

  const query = Route.useSearch();
  if (!data) {
    const filter = query.filter.flatMap((v) => {
      if (!legacyColor(v)) return [v];
      const color = colors.find(
        (c) => c.name.toLowerCase() === v.slice(6).toLowerCase(),
      );
      return color ? ["color:" + color.id] : [];
    });

    return (
      <Navigate
        to="/fabrics"
        replace
        search={(prev) => ({ ...prev, ...query, filter })}
      />
    );
  }
  return (
    <FilteredCatalog
      data={data}
      terms={{ colors, materials }}
      collection="fabrics"
    />
  );
}

export const Route = createFileRoute("/_filters/_materials/fabrics")({
  head: () =>
    pageHead(
      "/fabrics",
      "Silk & Cotton Fabrics in Hyderabad | ANUSRI Collections",
      "Discover silk and cotton fabrics at ANUSRI Collections in Hyderabad. Explore available fabrics, colours and designs online, then enquire via WhatsApp.",
    ),
  validateSearch: (input: Record<string, unknown>) =>
    validateCatalog("fabrics", input),
  loaderDeps: ({ search: { filter, page, sort } }) => ({ filter, page, sort }),
  loader: ({ abortController, deps }) =>
    deps.filter.some(legacyColor)
      ? null
      : loadCatalog("fabrics", deps, abortController.signal),
  pendingComponent: CatalogPending,
  component: FabricsPage,
});
