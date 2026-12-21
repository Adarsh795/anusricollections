import { useSyncExternalStore } from "react";
import type { BoutiqueProduct } from "@/features/products/components/boutique-product-card";
import {
  cartProduct,
  maxCartQuantity,
  sameLine,
} from "./cart-validation";
import {
  currentLine,
  getItemCount,
  getSnapshot,
  hasUnsavedChanges,
  setLine,
  subscribe,
  syncLine,
} from "./cart-storage";

export { maxCartQuantity };
export { retryCartChanges } from "./cart-storage";

function getServerCount() {
  return 0;
}

export function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot, () => undefined);
}

export function useCartCount() {
  return useSyncExternalStore(subscribe, getItemCount, getServerCount);
}

export function useHasUnsavedCartChanges() {
  return useSyncExternalStore(subscribe, hasUnsavedChanges, () => false);
}

export function addCartItem(product: BoutiqueProduct) {
  const { id } = product;
  const details = cartProduct(product);
  if (!details) return "invalid";
  const current = currentLine(id);
  if (current) {
    const refreshed = { product: details, quantity: current.quantity };
    if (sameLine(current, refreshed)) syncLine(id, current);
    else setLine(id, refreshed, current);
    return "existing";
  }
  setLine(id, { product: details, quantity: 1 }, current);
  return "added";
}

export function changeCartQuantity(id: string, delta: 1 | -1) {
  const current = currentLine(id);
  if (!current) {
    syncLine(id, undefined);
    return;
  }
  if (delta === 1 && current.quantity >= maxCartQuantity) {
    syncLine(id, current);
    return;
  }
  const quantity = current.quantity + delta;
  setLine(id, quantity > 0 ? { ...current, quantity } : undefined, current);
}

export function removeCartItem(id: string) {
  setLine(id, undefined, currentLine(id));
}
