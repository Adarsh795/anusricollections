export function ProductDetailsSkeleton() {
  return (
    <main className="mx-auto grid w-full max-w-screen-2xl items-start gap-8 px-gutter py-8 md:grid-cols-2 lg:gap-14">
      <span role="status" className="sr-only">Loading product details…</span>
      <div aria-hidden="true" className="aspect-4/5 rounded-xl bg-muted motion-safe:animate-pulse" />
      <div aria-hidden="true" className="space-y-6 motion-safe:animate-pulse">
        <div className="h-9 w-4/5 rounded bg-muted" />
        <div className="h-6 w-1/4 rounded bg-muted" />
        <div className="h-button rounded bg-muted" />
      </div>
    </main>
  );
}
