import { createFileRoute } from "@tanstack/react-router";
import { loadDetail } from "@/features/products/loaders";
import { ProductPage } from "@/features/products/components/product-page";
import { ProductDetailsSkeleton } from "@/components/skeleton/product-details-skeleton";
import { pageHead } from "@/lib/head";
const collection = "fabrics";
export const Route = createFileRoute("/fabrics/$slug")({
  loader: ({ abortController, params }) =>
    loadDetail(collection, params.slug, abortController.signal),
  head: ({ loaderData: data }) => {
    if (!data) return {};
    const title = data.product.title;
    return pageHead(
      data.product.href,
      title + " | ANUSRI Collections",
      `Explore ${title} at ANUSRI Collections, Hyderabad. View fabric details and enquire on WhatsApp.`,
      data.product,
    );
  },
  pendingComponent: ProductDetailsSkeleton,
  component: Page,
});
function Page() {
  return <ProductPage {...Route.useLoaderData()} />;
}
