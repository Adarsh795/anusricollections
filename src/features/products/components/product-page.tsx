import { structuredData } from "@/lib/head";
import { ProductDetails } from "./product-details";
import type { loadDetail } from "../loaders";

export function ProductPage(data: Awaited<ReturnType<typeof loadDetail>>) {
  return (
    <>
      <script type="application/ld+json">{structuredData(data.product)}</script>
      <ProductDetails {...data} />
    </>
  );
}
