import { MessageCircle } from "lucide-react";
import { whatsAppDraftUrl } from "@/lib/whatsapp";
import { formatProductPrice } from "../format-product-price";
import type { BoutiqueProduct } from "./boutique-product-card";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";
import { ProductCardPrice } from "./product-card";
import { ProductGallery, type GalleryImage } from "./product-gallery";

export function ProductDetails({ product, gallery }: {
  product: BoutiqueProduct;
  gallery: GalleryImage[];
}) {
  const { id, title, image, price, priceUnit } = product;
  const enquiryUrl = whatsAppDraftUrl([
    "Hello Anusri Collections, I'd like to enquire about this product.",
    `Product: ${title}`,
    `Price: ${formatProductPrice(price)}${priceUnit ? ` / ${priceUnit}` : ""}`,
    ...(/^https?:\/\//.test(image) ? [`Image: ${image}`] : []),
  ].join("\n"));

  return (
    <main className="mx-auto grid max-w-screen-2xl items-start gap-8 px-gutter py-8 text-espresso md:grid-cols-2 lg:gap-14">
      <ProductGallery key={id} title={title} images={gallery.length ? gallery : [{ id: "overview", src: image }]} />
      <section className="min-w-0 space-y-6">
        <h1 className="font-heading text-3xl leading-tight sm:text-4xl">{title}</h1>
        <ProductCardPrice unit={priceUnit} className="text-xl">{price}</ProductCardPrice>
        <div className="grid gap-2">
          <AddToCartButton product={product} className="w-full border border-burgundy bg-transparent uppercase tracking-widest text-burgundy hover:bg-burgundy hover:text-ivory" />
          <a
            href={enquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire on WhatsApp about ${title}`}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-none border border-burgundy/40 bg-transparent px-2 py-2 text-sm font-semibold text-burgundy transition-colors hover:border-burgundy hover:bg-burgundy hover:text-ivory"
          >
            <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
            Enquire on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
