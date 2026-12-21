import { storefrontOrigin } from "./storefront-origin";

const siteUrl = storefrontOrigin.parse(import.meta.env.VITE_SITE_URL?.trim() || "https://anusricollection.com");

export function canonicalFor(path: string) {
  return { canonical: new URL(path, siteUrl) };
}
