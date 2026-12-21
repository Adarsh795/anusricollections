import { useRouter } from "@tanstack/react-router";
import { useId, useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { CatalogQuery } from "./catalog-query";
import type { ProductCollection } from "../products";
import { useCatalogControls } from "./use-catalog-controls";

const sortOptions = [
  { value: "newest", label: "Default" },
  { value: "price-asc", label: "Low to high" },
  { value: "price-desc", label: "High to low" },
] satisfies { value: CatalogQuery["sort"]; label: string }[];

export function ToolbarControls({ summary }: { summary: string }) {
  const { controls, setControls, pending } = useCatalogControls();
  const sortId = useId();
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 border border-border bg-surface px-3 py-2 sm:px-4">
      <p
        role="status"
        aria-busy={pending}
        className="text-sm leading-snug font-semibold tabular-nums sm:order-0 sm:w-auto"
      >
        {summary}
      </p>
      <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm text-text-secondary">
        <label htmlFor={sortId} className="whitespace-nowrap">
          Sort by price
        </label>
        <Select<CatalogQuery["sort"]>
          items={sortOptions}
          value={controls.sort}
          onValueChange={(sort) => {
            if (sort) void setControls({ sort, page: 1 });
          }}
        >
          <SelectTrigger
            id={sortId}
            className="min-h-10 font-semibold text-foreground"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent align="end" className="w-max">
            {sortOptions.map(({ value, label }) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

interface PaginatedResultsProps {
  collection: ProductCollection;
  page: number;
  pageCount: number;
  children: ReactNode;
  waiting: boolean;
}

export function PaginatedResults({
  collection,
  page,
  pageCount,
  children,
  waiting,
}: PaginatedResultsProps) {
  const { controls, setControls } = useCatalogControls();
  const router = useRouter();
  const resultsRef = useRef<HTMLElement>(null);

  function goToPage(nextPage: number) {
    if (nextPage === page) return;
    void setControls({ page: nextPage });
    resultsRef.current?.scrollIntoView({ block: "start" });
  }

  return (
    <section
      ref={resultsRef}
      aria-busy={waiting}
      aria-label={`${collection} results`}
      className="@container/results min-w-0 scroll-mt-24"
    >
      <h2 className="sr-only">Products</h2>
      {children}
      {pageCount > 1 && (
        <PaginationControls
          waiting={waiting}
          prefetch={() => {
            if (!waiting && page < pageCount)
              void router.preloadRoute({
                to: `/${collection}`,
                search: { ...controls, page: page + 1 },
              });
          }}
          page={page}
          pageCount={pageCount}
          goToPage={goToPage}
        />
      )}
    </section>
  );
}

function PaginationControls({
  page,
  pageCount,
  goToPage,
  waiting,
  prefetch,
}: {
  waiting: boolean;
  prefetch: () => void;
  page: number;
  pageCount: number;
  goToPage: (page: number) => void;
}) {
  return (
    <Pagination aria-label="Catalog pages" className="mt-6">
      <PaginationContent className="flex-wrap justify-center gap-1">
        <PaginationItem>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            disabled={waiting || page === 1}
            aria-label="Previous page"
            onClick={() => goToPage(page - 1)}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
        </PaginationItem>
        {Array.from({ length: pageCount }, (_, index) => {
          const pageNumber = index + 1;
          return (
            <PaginationItem key={pageNumber}>
              <Button
                type="button"
                size="icon"
                variant={page === pageNumber ? "default" : "ghost"}
                disabled={waiting}
                aria-current={page === pageNumber ? "page" : undefined}
                aria-label={`Page ${pageNumber}`}
                onClick={() => goToPage(pageNumber)}
              >
                {pageNumber}
              </Button>
            </PaginationItem>
          );
        })}
        <PaginationItem>
          <Button
            type="button"
            size="icon"
            variant="ghost"
            onMouseEnter={prefetch}
            onFocus={prefetch}
            disabled={waiting || page === pageCount}
            aria-label="Next page"
            onClick={() => goToPage(page + 1)}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
