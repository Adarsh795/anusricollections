import { PrimaryLink } from "@/components/primary-link";
import { boutiqueContact as boutique } from "@/lib/boutique-contact";
import { chat, external } from "./contact-config";

export function BoutiqueInvitation() {
  return (
  <section className="bg-burgundy px-gutter py-section text-center text-ivory">
    <p className="text-caption tracking-eyebrow text-ivory/90 uppercase">Your next beautiful find</p>
    <h2 className="mt-2 font-heading text-h2 text-ivory">Something Beautiful Is Waiting for You.</h2>
    <p className="mx-auto my-5 max-w-2xl">Explore timeless sarees, beautiful dresses, and fabrics at ANUSRI Collections. Visit our boutique or simply send us a message — we’d love to help you find something special.</p>
    <div className="flex flex-col justify-center gap-3 sm:flex-row">
      <PrimaryLink href={boutique.directions} {...external} className="bg-ivory text-burgundy hover:bg-white">Visit Our Boutique</PrimaryLink>
      <PrimaryLink href={chat} {...external} className="border-gold bg-transparent text-ivory hover:bg-espresso">Chat on WhatsApp</PrimaryLink>
    </div>
  </section>
  );
}
