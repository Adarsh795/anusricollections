import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import {
  parseSearch,
  stringifySearch,
} from "@/features/products/catalog/catalog-query";
import NotFound from "@/components/not-found";
import { RouteError } from "@/components/route-error";

export const router = createRouter({
  routeTree,
  parseSearch,
  stringifySearch,
  defaultPreload: "intent",
  defaultStaleTime: 5 * 60_000,
  defaultGcTime: 30 * 60_000,
  defaultPreloadStaleTime: 30_000,
  defaultPreloadGcTime: 5 * 60_000,
  defaultPendingMs: 350,
  defaultPendingMinMs: 200,
  scrollRestoration: true,
  trailingSlash: "never",
  defaultNotFoundComponent: NotFound,
  defaultErrorComponent: RouteError,
  defaultPendingComponent: () => (
    <p role="status" className="p-6">
      Loading…
    </p>
  ),
});
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
