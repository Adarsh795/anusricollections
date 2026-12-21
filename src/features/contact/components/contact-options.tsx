import { ArrowUpRight, Camera, MapPin, Phone } from "lucide-react";
import SectionEyebrow from "@/features/home/components/section-eyebrow";
import { boutiqueContact as boutique } from "@/lib/boutique-contact";
import { external, heading, section } from "./contact-config";

const contacts = [
  { title: "Call Us", description: "Have a question? We’d love to hear from you.", detail: boutique.phone, label: "Call Now", href: boutique.phoneHref, icon: Phone },
  { title: "Find Us", description: "Visit us to explore our collections in person.", detail: boutique.address, label: "Get Directions", href: boutique.directions, icon: MapPin },
  { title: "Follow Our Journey", description: "Discover our collections, beautiful details, and boutique updates on Instagram.", detail: "@anusri.collection", label: "Visit Instagram", href: boutique.instagram, icon: Camera },
];

export function ContactOptions() {
  return (
  <section className={section}>
    <SectionEyebrow>Stay connected</SectionEyebrow>
    <h2 className={heading}>We’re Here to Help.</h2>
    <div className="mt-7 grid gap-4 md:grid-cols-3">
      {contacts.map(({ title, description, detail, label, href, icon: Icon }) => (
        <article key={href} className="flex flex-col items-start gap-3 rounded-lg border border-gold/30 bg-surface p-6">
          <Icon aria-hidden className="text-gold" />
          <h3 className="font-heading text-h3 text-burgundy">{title}</h3>
          <p>{description}</p><p className="text-sm">{detail}</p>
          <a href={href} {...(href.startsWith("tel:") ? {} : external)} className="mt-auto inline-flex min-h-11 items-center gap-1 font-semibold text-burgundy hover:underline">{label} <ArrowUpRight aria-hidden size={16} /></a>
        </article>
      ))}
    </div>
  </section>
  );
}
