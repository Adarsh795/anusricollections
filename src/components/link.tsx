import { Link as RouterLink } from "@tanstack/react-router";
import type { ComponentProps } from "react";
import { navbarItems } from "@/lib/consts";
import { collectionCategories } from "@/features/products/products";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };
export default function Link({ href, ...props }: Props) {
  const page = navbarItems.find((item) => item.href === href);
  if (page)
    return (
      <RouterLink {...props} to={page.href} activeOptions={{ exact: true }} />
    );
  for (const name of Object.keys(collectionCategories)) {
    if (isCollection(name) && href.startsWith("/" + name + "/")) {
      const slug = href.slice(name.length + 2);
      return <RouterLink {...props} to={`/${name}/$slug`} params={{ slug }} />;
    }
  }
  return <a {...props} href={href} />;
}
function isCollection(
  value: string,
): value is keyof typeof collectionCategories {
  return Object.hasOwn(collectionCategories, value);
}
