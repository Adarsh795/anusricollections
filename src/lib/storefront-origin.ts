import * as z from "zod/mini";

export const storefrontOrigin = z.pipe(
  z.string().check(
    z.trim(),
    z.regex(/^https?:\/\/[^/\\@?#\s]+\/?$/i),
    z.refine(value => URL.canParse(value)),
  ),
  z.transform(value => new URL(value).origin),
);
