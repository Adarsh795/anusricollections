import { useNavigate, useSearch, useRouterState } from "@tanstack/react-router";
import type { CatalogQuery } from "./catalog-query";
type Patch = Partial<Omit<CatalogQuery, "filter">> & {
  filter?: string[] | null;
};
export function useCatalogControls() {
  const navigate = useNavigate();
  const committed = useSearch({
    strict: false,
    select: ({ filter = [], page = 1, sort = "newest" }) => ({
      filter,
      page,
      sort,
    }),
  });
  const pending = useRouterState({ select: (s) => s.isLoading });
  // Reflect the target URL immediately while the current grid stays on screen.
  const target = useRouterState({
    select: ({ isLoading, location, resolvedLocation }) =>
      isLoading && location.pathname === resolvedLocation?.pathname
        ? location.search
        : undefined,
  });
  const controls = target
    ? {
        ...committed,
        filter: Array.isArray(target.filter) ? target.filter : [],
        sort: target.sort ?? "newest",
      }
    : committed;
  function setControls(update: Patch | ((query: CatalogQuery) => Patch)) {
    return navigate({
      to: ".",
      resetScroll: false,
      search: (prev) => {
        const current = { ...prev, ...controls };
        const patch = typeof update === "function" ? update(current) : update;
        return {
          ...current,
          ...patch,
          filter: patch.filter === null ? [] : (patch.filter ?? current.filter),
        };
      },
    });
  }
  return { controls, setControls, pending };
}
