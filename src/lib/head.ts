import { canonicalFor } from "./canonical";
import type { BoutiqueProduct } from "@/features/products/components/boutique-product-card";
export function pageHead(
  path: string,
  title = "ANUSRI Collections",
  description = "Browse sarees, dresses, fabrics and beads at ANUSRI Collections in Hyderabad.",
  product?: BoutiqueProduct,
) {
  const url = canonicalFor(path).canonical.href;
  const image = product
    ? new URL(product.image, url).href
    : canonicalFor("/Maroon and Gold Saree Elegance.png").canonical.href;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: product ? "product" : "website" },
      { property: "og:image", content: image },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function structuredData(product: BoutiqueProduct) {
  const url = canonicalFor(product.href).canonical.href;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.title,
        image: new URL(product.image, url).href,
        category: product.category,
        url,
        ...(typeof product.price === "number"
          ? {
              offers: {
                "@type": "Offer",
                price: product.price,
                priceCurrency: "INR",
                url,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: ["Home", product.category, product.title].map(
          (name, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: [
              canonicalFor("/").canonical.href,
              new URL(".", url).href,
              url,
            ][i],
          }),
        ),
      },
    ],
  }).replaceAll("<", "\\u003c");
}
