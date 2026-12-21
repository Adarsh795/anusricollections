import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { GoogleMap } from "@/components/google-map";
import { PrimaryLink } from "@/components/primary-link";
import SectionEyebrow from "@/features/home/components/section-eyebrow";
import { boutiqueContact as boutique } from "@/lib/boutique-contact";
import { action, external, heading, section } from "./contact-config";

export function BoutiqueLocation() {
  return (
    <section className="border-y border-gold/30 bg-surface">
      <div className={`${section} grid gap-stack lg:grid-cols-[2fr_3fr]`}>
        <div className="space-y-4">
          <SectionEyebrow>Find us</SectionEyebrow>
          <h2 className={heading}>Come In, Explore &amp; Feel at Home.</h2>
          <p>There’s something special about choosing your favorite pieces in person — feeling the fabrics, exploring colors, and discovering styles that truly speak to you.</p>
          <p>We’d love to welcome you to ANUSRI Collections.</p>
          <address className="flex items-start gap-3 not-italic"><MapPin aria-hidden className="shrink-0 text-gold" />{boutique.address}</address>
          <p className="flex items-start gap-3"><Clock aria-hidden className="shrink-0 text-gold" /><span>{boutique.days}<br />{boutique.hours}</span></p>
          <PrimaryLink href={boutique.directions} {...external} className={action}>Get Directions <ArrowUpRight /></PrimaryLink>
        </div>
        <GoogleMap embedUrl={boutique.embedUrl} />
      </div>
    </section>
  );
}
