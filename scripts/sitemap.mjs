import { writeFile } from "node:fs/promises";
import { loadEnv } from "vite";
import { z } from "zod";
const env = loadEnv("production", process.cwd(), "VITE_");
const origin = new URL(env.VITE_SITE_URL || "https://anusricollection.com")
  .origin;
const paths = [
  "/",
  "/contact",
  "/services",
  "/services/bead-work",
  "/services/custom-stitching",
  "/services/maggam-work",
];
const posts = z.array(z.object({ slug: z.string().regex(/^[^/\\?#\s]+$/u) }));
for (const collection of ["sarees", "dresses", "fabrics", "beads"]) {
  paths.push("/" + collection);
  try {
    const url = new URL(
      env.VITE_WORDPRESS_API_URL.replace(/\/+$/, "") +
        "/" +
        env["VITE_WP_" + collection.toUpperCase() + "_ENDPOINT"],
    );
    url.searchParams.set("_fields", "slug");
    url.searchParams.set("per_page", "100");
    let pages = 1;
    for (let page = 1; page <= pages; page++) {
      url.searchParams.set("page", String(page));
      const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
      if (!response.ok) throw new Error();
      pages = Number(response.headers.get("X-WP-TotalPages"));
      if (!Number.isSafeInteger(pages) || pages < 0) throw new Error();
      for (const { slug } of posts.parse(await response.json()))
        paths.push("/" + collection + "/" + encodeURIComponent(slug));
    }
  } catch {
    console.warn(
      "Sitemap incomplete for " +
        collection +
        ". Verify public configuration and rebuild.",
    );
  }
}
const urls = [...new Set(paths)].map(
  (p) =>
    "<url><loc>" +
    new URL(p, origin).href.replaceAll("&", "&amp;") +
    "</loc></url>",
);
await writeFile(
  "dist/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join("\n") +
    "\n</urlset>\n",
);
await writeFile(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
);
console.log("Sitemap URLs", urls.length);
