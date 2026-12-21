import { useLocation } from "@tanstack/react-router";
import * as ProductCatalog from "@/features/products/catalog/product-catalog";
import { wordpressProductPageSize } from "@/lib/wordpress/get-wordpress-product-page";
import {
  catalogTitles,
  type ProductCollection,
} from "@/features/products/products";
import { ProductCardSkeleton } from "./product-card-skeleton";

function CatalogResultsSkeleton({
  collection,
}: {
  collection: ProductCollection;
}) {
  return (
    <div className="@container/results min-w-0">
      <span className="sr-only" role="status">
        Loading products…
      </span>
      <div aria-hidden="true" className="mb-4 h-14 rounded-lg bg-muted" />
      <div className="grid grid-cols-1 gap-3 @xs/results:grid-cols-2 @2xl/results:grid-cols-3 @4xl/results:grid-cols-4 sm:gap-4">
        {Array.from({ length: wordpressProductPageSize }, (_, index) => (
          <ProductCardSkeleton
            key={index}
            variant={collection === "fabrics" ? "fabric" : "standard"}
          />
        ))}
      </div>
    </div>
  );
}

export function CatalogPending() {
  const path = useLocation({ select: (location) => location.pathname });
  const collection = path.split("/")[1];
  if (
    collection !== "sarees" &&
    collection !== "fabrics" &&
    collection !== "dresses" &&
    collection !== "beads"
  )
    return null;
  const results = <CatalogResultsSkeleton collection={collection} />;
  return (
    <ProductCatalog.Root>
      <ProductCatalog.Title>{catalogTitles[collection]}</ProductCatalog.Title>
      <ProductCatalog.Content>
        {collection === "beads" ? (
          <div className="col-span-full min-w-0">{results}</div>
        ) : (
          <>
            <div className="hidden lg:block">
              <p role="status" className="p-3 text-sm">
                Loading filters…
              </p>
            </div>
            {results}
          </>
        )}
      </ProductCatalog.Content>
    </ProductCatalog.Root>
  );
}
