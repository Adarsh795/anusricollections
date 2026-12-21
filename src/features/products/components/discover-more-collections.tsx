import { ArrowRight } from "lucide-react";
import Image from "@/components/image";
import Link from "@/components/link";
import { useId } from "react";

import { collections } from "../collections";
import type { ProductCollection } from "../products";

export function RelatedCollections({ current }: { current: ProductCollection }) {
  const titleId = useId();
  const related = collections.filter(({ href }) => href !== `/${current}`);

  return (
    <section aria-labelledby={titleId} className="mt-12 sm:mt-16">
      <div className="mb-6 flex items-center justify-center gap-4 sm:mb-8 sm:gap-6">
        <span aria-hidden="true" className="h-px max-w-24 flex-1 bg-gold/60" />
        <h2
          id={titleId}
          className="text-center text-2xl leading-tight text-balance text-link sm:text-3xl lg:text-4xl"
        >
          Discover More Collections
        </h2>
        <span aria-hidden="true" className="h-px max-w-24 flex-1 bg-gold/60" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
        {related.map(({ title, image, href, objectPosition }) => (
          <Link
            key={href}
            href={href}
            className="group relative isolate flex aspect-3/2 w-full min-w-0 items-end overflow-hidden rounded-xl bg-espresso text-ivory focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy sm:aspect-3/4 lg:aspect-5/6"
          >
            <Image
              src={image}
              alt=""
              fill
              loading="lazy"
              sizes="auto"
              style={{ objectPosition: href === "/dresses" ? "center top" : objectPosition }}
              className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-t from-espresso via-espresso/40 to-transparent to-75%"
            />
            <div className="flex w-full items-center justify-between gap-2 p-5 sm:p-4 lg:p-6">
              <h3 className="text-2xl leading-tight lg:text-3xl xl:text-4xl">{title}</h3>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ivory/70 group-hover:bg-ivory group-hover:text-burgundy group-focus-visible:bg-ivory group-focus-visible:text-burgundy lg:size-11">
                <ArrowRight aria-hidden="true" className="size-5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
