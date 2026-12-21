import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";

function Page() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-gutter py-section">
      <h1>Custom Switching</h1>
      <p className="mt-4 text-text-secondary">This page is coming soon.</p>
    </main>
  );
}

export const Route = createFileRoute("/services/custom-stitching")({
  head: () => pageHead("/services/custom-stitching"),

  component: Page,
});
