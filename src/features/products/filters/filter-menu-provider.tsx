import type { ReactNode } from "react";
import { useCatalogControls } from "@/features/products/catalog/use-catalog-controls";
import { parseCatalogFilter, type FilterCollection } from "./catalog-filters";
import { FilterMenuContext } from "./filter-menu-context";

export function FilterMenuProvider({ collection, children }: { collection: FilterCollection; children: ReactNode }) {
  const { controls, setControls } = useCatalogControls();
  const valid = (value: string) => Boolean(parseCatalogFilter(collection, value));
  const selected = new Set(controls.filter.filter(valid));

  function onToggle(id: string) {
    void setControls(({ filter: current }) => {
      const next = new Set(current.filter(valid));
      if (!next.delete(id)) next.add(id);
      return { filter: next.size ? [...next] : null, page: 1 };
    });
  }

  function onClear() {
    void setControls({ filter: null, page: 1 });
  }

  return (
    <FilterMenuContext value={{ selected, onClear, onToggle }}>
      {children}
    </FilterMenuContext>
  );
}
