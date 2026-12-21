import { CatalogPending } from "@/components/skeleton/catalog-results-skeleton";
import { createFileRoute } from "@tanstack/react-router";
import { loadTerms, taxonomyCache } from "@/features/products/loaders";

export const Route = createFileRoute("/_filters/_materials/dresses")({
  ...taxonomyCache,
  pendingComponent: CatalogPending,
  loader: ({ abortController }) => loadTerms("dresses", abortController.signal),
});
