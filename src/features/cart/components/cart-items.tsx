import Image from "@/components/image";
import { useState, type ComponentProps } from "react";
import { cartDrawerHandle } from "../cart-drawer-handle";
import { Drawer, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import Link from "@/components/link";
import { MessageCircle, Minus, Plus, X } from "lucide-react";
import { whatsAppDraftUrl } from "@/lib/whatsapp";
import { storefrontOrigin } from "@/lib/storefront-origin";
import { formatProductPrice } from "@/features/products/format-product-price";

import { Button } from "@/components/ui/button";
import {
  changeCartQuantity,
  maxCartQuantity,
  removeCartItem,
  retryCartChanges,
  useCart,
  useHasUnsavedCartChanges,
} from "../cart";
import { ProductCardPrice } from "@/features/products/components/product-card";

export function CartTrigger(props: ComponentProps<typeof DrawerTrigger>) {
  return <DrawerTrigger {...props} handle={cartDrawerHandle} />;
}

export function CartDrawer() {
  return (
    <Drawer swipeDirection="right" handle={cartDrawerHandle}>
      <DrawerContent className="w-11/12! max-w-lg bg-surface text-espresso data-[swipe-direction=right]:rounded-none">
        <header className="mx-5 flex shrink-0 items-center justify-between border-b border-gold py-5">
          <DrawerTitle className="text-3xl">Cart</DrawerTitle>
          <DrawerClose aria-label="Close cart" className="grid size-11 cursor-pointer place-items-center"><X /></DrawerClose>
        </header>
        <CartStorageWarning />
        <CartItems />
      </DrawerContent>
    </Drawer>
  );
}

function CartStorageWarning() {
  const unsaved = useHasUnsavedCartChanges();
  return unsaved ? <CartStorageRetry /> : null;
}

function CartStorageRetry() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="mx-5 mt-3 text-sm text-burgundy">
      <p role="status">
        {failed ? "Some changes still couldn’t be saved." : "Some cart changes haven’t been saved."}
        {" "}Refreshing or closing this tab may undo them.
      </p>
      <Button
        type="button"
        variant="link"
        className="min-h-11 cursor-pointer px-0 text-burgundy underline"
        onClick={() => setFailed(!retryCartChanges())}
      >
        Retry saving
      </Button>
    </div>
  );
}

const configuredOrigin = storefrontOrigin.safeParse(import.meta.env.VITE_STOREFRONT_URL).data;

function enquiryImage(src: string) {
  if (src === "/product-image-unavailable.svg") return;
  // WordPress media URLs are already validated. Only older carts need a base URL.
  if (!src.startsWith("/")) return src;
  const origin = configuredOrigin ??
    (typeof window !== "undefined" ? window.location.origin : undefined);
  if (origin && URL.canParse(src, origin)) {
    return new URL(src, origin).href;
  }
}

function CartItems() {
  const cart = useCart();
  if (!cart) {
    return <p role="status" className="p-5 text-text-secondary">Loading cart…</p>;
  }

  const lines = Array.from(cart.values());
  if (lines.length === 0) {
    return (
      <div className="p-5 space-y-3">
        <p className="text-text-secondary">Your cart is empty.</p>
        <DrawerClose nativeButton={false} render={<Link href="/sarees" />} className="font-semibold text-link underline underline-offset-4">
          Browse Sarees
        </DrawerClose>
      </div>
    );
  }

  const subtotal = lines.reduce<number | null>((total, { product, quantity }) =>
    total !== null && typeof product.price === "number" ? total + product.price * quantity : null, 0);
  const enquiryUrl = whatsAppDraftUrl([
    "Hello Anusri Collections, I'd like to enquire about the items in my cart.",
    ...lines.map(({ product, quantity }) => {
      const item = `${product.title} — Quantity: ${quantity}${product.priceUnit ? " m" : ""}`;
      const image = enquiryImage(product.image);
      return image ? `${item}\nImage: ${image}` : item;
    }),
    `Estimated subtotal: ${formatProductPrice(subtotal ?? "Price on request")}`,
    "Please confirm the current price and availability.",
  ].join("\n"));

  return (
    <>
      <ul aria-label="Cart items" className="min-h-0 flex-1 divide-y divide-border overflow-y-auto px-5">
        {lines.map(({ product: { id, title, href, image, category, color, price, priceUnit }, quantity }) => (
          <li key={id} className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 py-6">
            <Image src={image} alt="" width={96} height={128} className="row-span-2 aspect-3/4 w-16 rounded-sm object-cover sm:w-24" />
            <div className="min-w-0">
              {href === "/sarees" ? (
                <>
                  <p className="font-heading text-lg">{title}</p>
                  <DrawerClose nativeButton={false} render={<Link href={href} />} className="text-sm text-link underline">
                    Browse Sarees
                  </DrawerClose>
                </>
              ) : (
                <DrawerClose nativeButton={false} render={<Link href={href} />} className="font-heading text-lg text-link hover:underline">
                  {title}
                </DrawerClose>
              )}
              <p className="my-1 text-text-secondary">{[category, color].filter(Boolean).join(" · ")}</p>
              <ProductCardPrice unit={priceUnit} className="mt-1 text-base">{price}</ProductCardPrice>
            </div>
            <div className="col-start-2 flex flex-wrap items-center gap-2">
              <div role="group" aria-label={`Quantity for ${title}`} className="flex items-center gap-1">
                <Button type="button" variant="outline" size="icon" className="size-11" aria-label={`Decrease quantity of ${title}`} disabled={quantity === 1} onClick={() => changeCartQuantity(id, -1)}>
                  <Minus aria-hidden="true" />
                </Button>
                <span className="min-w-8 text-center text-sm tabular-nums">
                  {quantity}{priceUnit ? " m" : ""}
                </span>
                <Button type="button" variant="outline" size="icon" className="size-11" aria-label={`Increase quantity of ${title}`} disabled={quantity >= maxCartQuantity} onClick={() => changeCartQuantity(id, 1)}>
                  <Plus aria-hidden="true" />
                </Button>
              </div>
              <button type="button" className="min-h-11 cursor-pointer px-2 text-sm text-link underline underline-offset-2" aria-label={`Remove ${title} from cart`} onClick={() => removeCartItem(id)}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div role="status" className="flex flex-wrap items-center justify-between gap-2 border-t border-border px-4 py-4 font-semibold sm:px-6">
        <span>Estimated subtotal</span>
        <ProductCardPrice className="text-xl">{subtotal ?? "Price on request"}</ProductCardPrice>
      </div>
      <a href={enquiryUrl} target="_blank" rel="noopener noreferrer" className="mx-5 mb-5 flex min-h-11 items-center justify-center gap-2 rounded-none border border-burgundy/40 bg-surface p-3 font-semibold text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-ivory">
        <MessageCircle aria-hidden="true" className="size-4" />
        Enquire on WhatsApp
      </a>
    </>
  );
}
