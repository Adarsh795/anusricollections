import { z } from "zod";

const googleEmbed = z.httpUrl().transform(value => new URL(value)).refine(url => {
  if (url.protocol !== "https:" || url.username || url.password || url.port) return false;
  if (!["www.google.com", "maps.google.com", "google.com"].includes(url.hostname)) return false;
  if (url.pathname === "/maps/embed") return !!url.searchParams.get("pb");
  return url.pathname === "/maps" && url.searchParams.get("output") === "embed" &&
    !!url.searchParams.get("q");
});

const configuredMap = googleEmbed.safeParse(import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL?.trim());

export function GoogleMap({ embedUrl }: { embedUrl: string }) {
  return (
    <iframe
      src={configuredMap.data?.href ?? embedUrl}
      sandbox="allow-scripts"
      title="ANUSRI Collections boutique location"
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
      className="block h-87.5 w-full rounded-lg border border-gold/30 lg:h-112.5"
    />
  );
}
