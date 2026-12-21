import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { addCartItem } from "../cart";
import { cartDrawerHandle } from "../cart-drawer-handle";
import type { BoutiqueProduct } from "@/features/products/components/boutique-product-card";

interface AddToCartButtonProps {
  product: BoutiqueProduct;
  className?: string;
}

export function AddToCartButton({
  product,
  className,
}: AddToCartButtonProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [failed, setFailed] = useState(false);
  const openTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(openTimer.current), []);

  function addToCart() {
    if (openTimer.current !== undefined) return;

    const result = addCartItem(product);
    setFailed(result === "invalid");
    if (result === "invalid") return;
    if (result === "existing") {
      cartDrawerHandle.open(null);
      return;
    }

    setIsAdding(true);
    openTimer.current = window.setTimeout(() => {
      openTimer.current = undefined;
      setIsAdding(false);
      cartDrawerHandle.open(null);
    }, 300);
  }

  return (
    <>
      <Button
        type="button"
        aria-label={`Add to cart: ${product.title}`}
        aria-haspopup="dialog"
        aria-busy={isAdding}
        aria-disabled={isAdding}
        className={cn("min-h-11 cursor-pointer rounded-none whitespace-normal", className)}
        onClick={addToCart}
      >
        {isAdding && <LoaderCircle aria-hidden="true" className="size-3.5 motion-safe:animate-spin" />}
        {isAdding ? "Adding…" : "Add to cart"}
      </Button>
      {failed && <p role="alert" className="text-sm text-burgundy">This product could not be added to your cart.</p>}
    </>
  );
}
