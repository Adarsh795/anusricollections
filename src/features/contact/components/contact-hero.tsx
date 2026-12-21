import Image from "@/components/image";
import SectionEyebrow from "@/features/home/components/section-eyebrow";
import { section } from "./contact-config";

export function ContactHero() {
  return (
    <section
      id="about"
      className={`${section} grid items-center gap-stack md:grid-cols-2`}
    >
      <div className="max-w-xl space-y-4">
        <SectionEyebrow>We’d love to meet you</SectionEyebrow>
        <h1 className="font-heading text-h1 text-burgundy">
          A Little Conversation, A Beautiful Beginning.
        </h1>
        <p>
          At ANUSRI Collections, we believe finding something beautiful is a
          personal experience. Whether you’re searching for the perfect saree,
          exploring dresses, or looking for fabrics, we’d love to help.
        </p>
        <p>
          Visit our boutique or connect with us directly. We’re always happy to
          hear from you.
        </p>
      </div>
      <div className="relative aspect-video overflow-hidden rounded-lg md:aspect-4/3">
        <Image
          src="/Maroon and Gold Saree Elegance.png"
          alt=""
          fill preload
          sizes="(min-width: 48rem) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
