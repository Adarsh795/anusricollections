import { getShowcaseProducts } from "@/features/home/showcase";
import type { ProductCollection } from "@/features/products/products";
import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";

import { CollectionShowcases } from "@/features/home/components/collection-showcases";
import CollectionsComponent from "@/features/home/components/collections-component";
import HeroComponent from "@/features/home/components/hero-component";

function Home() {
  return (
    <main>
      <HeroComponent />
      <CollectionsComponent />
      <CollectionShowcases />
    </main>
  );
}

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "/",
      "ANUSRI Collections | Sarees & Boutique Wear in Hyderabad",
      "Explore sarees, ethnic dresses, dress materials, fabrics and beads at ANUSRI Collections in Mehdipatnam, Hyderabad. Browse online or visit our boutique.",
    ),

  loader: ({ abortController }) => {
    const load = (name: ProductCollection) =>
      getShowcaseProducts(name, abortController.signal).catch(() => null);
    return {
      sarees: load("sarees"),
      beads: load("beads"),
      dresses: load("dresses"),
      fabrics: load("fabrics"),
    };
  },
  component: Home,
});
