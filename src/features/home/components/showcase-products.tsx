import { useDeferredValue } from "react";
import { Await, getRouteApi, useRouter } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { productCount } from "../showcase";
import { ProductGridSkeleton } from "@/components/skeleton/product-card-skeleton";
import { BoutiqueProductGrid } from "@/features/products/components/boutique-product-grid";
import type { ProductCollection } from "@/features/products/products";

const home = getRouteApi("/");

export function ShowcaseProducts({
  collection,
}: {
  collection: ProductCollection;
}) {
  const variant = collection === "fabrics" ? "fabric" : "standard";
  const router = useRouter();
  const promise = home.useLoaderData({ select: (data) => data[collection] });
  const visible = useDeferredValue(promise);
  return (
    <Await
      promise={visible}
      fallback={<ProductGridSkeleton count={productCount} variant={variant} />}
    >
      {(products) =>
        products === null ? (
          <div role="alert" className="p-4 space-y-3">
            <p>
              {navigator.onLine
                ? `We couldn’t load ${collection}.`
                : "You’re offline. Check your connection."}
            </p>
            <Button
              onClick={() =>
                void router.invalidate({
                  filter: (match) => match.routeId === "/",
                })
              }
            >
              Try again
            </Button>
          </div>
        ) : products.length ? (
          <BoutiqueProductGrid products={products} cardVariant={variant} />
        ) : (
          <p>No {collection} available right now.</p>
        )
      }
    </Await>
  );
}
