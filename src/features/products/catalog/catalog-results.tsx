import type { loadCatalog } from "../loaders";
import { wordpressProductPageSize as size } from "@/lib/wordpress/get-wordpress-product-page";
import type { ProductCollection } from "../products";

import { toBoutiqueProduct } from "../wordpress-product";
import { BoutiqueProductCard } from "../components/boutique-product-card";
import { PaginatedResults, ToolbarControls } from "./catalog-browser";
import { useCatalogControls } from "./use-catalog-controls";

export type CatalogData = Awaited<ReturnType<typeof loadCatalog>>;
export function CatalogResults({
  collection,
  data,
}: {
  collection: ProductCollection;
  data: CatalogData;
}) {
  const { controls, pending } = useCatalogControls();
  const { total, totalPages, result } = data;
  const offset = (controls.page - 1) * size;
  const last = Math.min(total, offset + size);
  const summary = pending
    ? "Loading…"
    : !result.length
      ? `No ${collection} available`
      : result.length === last - offset
        ? `Showing ${offset + 1}–${last} of ${total} ${collection}`
        : `Showing ${result.length} on this page`;
  return (
    <PaginatedResults
      collection={collection}
      page={controls.page}
      pageCount={totalPages}
      waiting={pending}
    >
      <ToolbarControls summary={summary} />
      <ul className="grid grid-cols-2 items-stretch gap-3 @2xl/results:grid-cols-3 @4xl/results:grid-cols-4 sm:gap-4">
        {result.map((item, index) => (
          <li key={item.id} className="min-w-0">
            <BoutiqueProductCard
              product={toBoutiqueProduct(item, collection)}
              imageClassName="object-contain"
              variant={collection === "fabrics" ? "fabric" : "standard"}
              priority={index === 0}
            />
          </li>
        ))}
      </ul>
    </PaginatedResults>
  );
}
