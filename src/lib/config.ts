import { z } from "zod";

const slug = z
  .string()
  .trim()
  .regex(/^[a-zA-Z0-9_-]+$/);
const env = z
  .object({
    VITE_WORDPRESS_API_URL: z
      .httpUrl()
      .transform((value) => new URL(value))
      .refine(
        (url) => !url.username && !url.password && !url.search && !url.hash,
      ),
    VITE_WP_SAREES_ENDPOINT: slug,
    VITE_WP_DRESSES_ENDPOINT: slug,
    VITE_WP_FABRICS_ENDPOINT: slug,
    VITE_WP_BEADS_ENDPOINT: slug,
    VITE_WP_MEDIA_ENDPOINT: slug,
    VITE_WP_SAREE_CATEGORIES_ENDPOINT: slug,
    VITE_WP_DRESS_CATEGORIES_ENDPOINT: slug,
    VITE_WP_COLORS_ENDPOINT: slug,
    VITE_WP_MATERIALS_ENDPOINT: slug,
  })
  .parse({
    VITE_WORDPRESS_API_URL: import.meta.env.VITE_WORDPRESS_API_URL,
    VITE_WP_SAREES_ENDPOINT: import.meta.env.VITE_WP_SAREES_ENDPOINT,
    VITE_WP_SAREE_CATEGORIES_ENDPOINT: import.meta.env
      .VITE_WP_SAREE_CATEGORIES_ENDPOINT,
    VITE_WP_COLORS_ENDPOINT: import.meta.env.VITE_WP_COLORS_ENDPOINT,
    VITE_WP_MEDIA_ENDPOINT: import.meta.env.VITE_WP_MEDIA_ENDPOINT,
    VITE_WP_DRESSES_ENDPOINT: import.meta.env.VITE_WP_DRESSES_ENDPOINT,
    VITE_WP_DRESS_CATEGORIES_ENDPOINT: import.meta.env
      .VITE_WP_DRESS_CATEGORIES_ENDPOINT,
    VITE_WP_FABRICS_ENDPOINT: import.meta.env.VITE_WP_FABRICS_ENDPOINT,
    VITE_WP_BEADS_ENDPOINT: import.meta.env.VITE_WP_BEADS_ENDPOINT,
    VITE_WP_MATERIALS_ENDPOINT: import.meta.env.VITE_WP_MATERIALS_ENDPOINT,
  });

export const {
  VITE_WP_SAREE_CATEGORIES_ENDPOINT: WP_SAREE_CATEGORIES_ENDPOINT,
  VITE_WP_DRESS_CATEGORIES_ENDPOINT: WP_DRESS_CATEGORIES_ENDPOINT,
  VITE_WP_COLORS_ENDPOINT: WP_COLORS_ENDPOINT,
  VITE_WP_MATERIALS_ENDPOINT: WP_MATERIALS_ENDPOINT,
} = env;

const base = env.VITE_WORDPRESS_API_URL.href.replace(/\/+$/, "");
export const SAREES_ENDPOINT = base + "/" + env.VITE_WP_SAREES_ENDPOINT;
export const DRESSES_ENDPOINT = base + "/" + env.VITE_WP_DRESSES_ENDPOINT;
export const FABRICS_ENDPOINT = base + "/" + env.VITE_WP_FABRICS_ENDPOINT;
export const BEADS_ENDPOINT = base + "/" + env.VITE_WP_BEADS_ENDPOINT;
export const MEDIA_ENDPOINT = base + "/" + env.VITE_WP_MEDIA_ENDPOINT;
export const SAREE_CATEGORIES_ENDPOINT =
  base + "/" + WP_SAREE_CATEGORIES_ENDPOINT;
export const DRESS_CATEGORIES_ENDPOINT =
  base + "/" + WP_DRESS_CATEGORIES_ENDPOINT;
export const COLORS_ENDPOINT = base + "/" + WP_COLORS_ENDPOINT;
export const MATERIALS_ENDPOINT = base + "/" + WP_MATERIALS_ENDPOINT;

export const mediaOrigin = new URL(MEDIA_ENDPOINT).origin;
