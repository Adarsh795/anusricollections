import {mediaOrigin} from "@/lib/config"
import * as z from "zod/mini";
import type { BoutiqueProduct } from "@/features/products/components/boutique-product-card";
import { collectionCategories } from "@/features/products/products";
import { isWordPressMediaUrl } from "@/lib/wordpress/media-url";

export const maxCartQuantity = 99;

function isCartImage(src: string) {
  if (src.startsWith("/")) return src.length > 1 && !src.startsWith("//") && !/[\\\s]/u.test(src);
  return isWordPressMediaUrl(src, mediaOrigin);
}

const cartPrice = z.union([
  z.literal("Price on request"),
  z.number().check(z.nonnegative()),
  // Older cart entries may contain a decimal price as text.
  z.pipe(z.string().check(z.trim(), z.regex(/^\d+(?:\.\d+)?$/)), z.coerce.number()),
]);

const cartProductSchema = z.object({
  id: z.string().check(z.regex(/^wp:[a-z]+:[1-9]\d*$/)),
  title: z.string().check(z.trim(), z.minLength(1)),
  href: z.string(),
  image: z.string().check(z.refine(isCartImage)),
  category: z.string(),
  price: cartPrice,
  color: z.nullish(z.string()),
  priceUnit: z.pipe(z.nullish(z.literal("meter")), z.transform(unit => unit ?? undefined)),
}).check(z.refine(({ href, id }) => {
  if (id.startsWith("wp:saree:") && (href === "/sarees" || /^\/sarees\/id\/[1-9]\d*$/.test(href))) return true;
  const route = /^\/([a-z0-9-]+)\/([^/\\?#\s]+)$/u.exec(href);
  if (!route || route[2] === "." || route[2] === "..") return false;
  if (!Object.hasOwn(collectionCategories, route[1])) return false;
  const category = collectionCategories[route[1] as keyof typeof collectionCategories];
  return id.startsWith(`wp:${category.toLowerCase()}:`);
}));

const cartLineSchema = z.object({
  product: cartProductSchema,
  quantity: z.int().check(z.positive()),
});

export type CartLine = z.infer<typeof cartLineSchema>;

export function cartProduct(product: BoutiqueProduct) {
  return cartProductSchema.safeParse(product).data;
}

export function readLine(value: string | null, id: string): CartLine | undefined {
  if (!value) return;
  let record: unknown;
  try {
    record = JSON.parse(value);
  } catch {
    return undefined;
  }
  const parsed = cartLineSchema.safeParse(record);
  if (!parsed.success || parsed.data.product.id !== id) return;
  const { quantity, product } = parsed.data;
  // Legacy saree links have no slug. Keep the item and link to the collection.
  if (product.href.startsWith("/sarees/id/")) product.href = "/sarees";
  return { product, quantity: Math.min(quantity, maxCartQuantity) };
}

export function sameLine(a: CartLine | undefined, b: CartLine | undefined) {
  if (a === b) return true;
  if (!a || !b || a.quantity !== b.quantity) return false;
  const left = a.product;
  const right = b.product;
  return left === right || (
    left.id === right.id &&
    left.title === right.title &&
    left.href === right.href &&
    left.image === right.image &&
    left.category === right.category &&
    left.color === right.color &&
    left.price === right.price &&
    left.priceUnit === right.priceUnit
  );
}
