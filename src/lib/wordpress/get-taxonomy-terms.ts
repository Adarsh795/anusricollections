import { decodeHTMLStrict } from "entities/decode";
import { z } from "zod";
import { fetchWordPressPages } from "./fetch-wordpress-pages";

const hexColor = z
  .string()
  .trim()
  .regex(/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i);
const termSchema = z.object({
  id: z.int().positive(),
  name: z
    .string()
    .transform((name) => decodeHTMLStrict(name))
    .pipe(z.string().trim().min(1)),
  acf: z.object({ hex_code: hexColor }).optional().catch(undefined),
});
const terms = termSchema.nullable().catch(null).array();
export type TaxonomyTerm = z.infer<typeof termSchema>;

export async function getTaxonomyTerms(
  endpoint: string,
  label: string,
  withColor: boolean,
  signal?: AbortSignal,
) {
  const url = new URL(endpoint);
  url.searchParams.set("per_page", "100");
  url.searchParams.set("_fields", withColor ? "id,name,acf" : "id,name");
  const entries = await fetchWordPressPages(url, (data) => terms.parse(data), {
    label,
    signal,
    maxPages: 100,
  });
  const valid = entries.filter((term) => term !== null);
  if (entries.length && !valid.length)
    throw new Error(`No valid terms for ${label}`);
  if (valid.length !== entries.length) {
    console.warn(
      `Skipped invalid terms for ${label}:`,
      entries.length - valid.length,
    );
  }
  return valid;
}
