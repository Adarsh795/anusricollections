import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/head";

import { ContactHero } from "@/features/contact/components/contact-hero";
import { BoutiqueLocation } from "@/features/contact/components/boutique-location";
import { WhatsAppEnquiry } from "@/features/contact/components/whatsapp-enquiry";
import { ContactOptions } from "@/features/contact/components/contact-options";
import { BoutiqueInvitation } from "@/features/contact/components/boutique-invitation";

function ContactPage() {
  return (
    <main className="bg-ivory font-body leading-relaxed text-espresso">
      <ContactHero />
      <BoutiqueLocation />
      <WhatsAppEnquiry />
      <ContactOptions />
      <BoutiqueInvitation />
    </main>
  );
}

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "/contact",
      "Contact ANUSRI Collections | Mehdipatnam, Hyderabad",
      "Visit ANUSRI Collections in LIC Colony, Mehdipatnam, Hyderabad. Find our address, opening hours, Google Maps directions and WhatsApp contact details.",
    ),

  component: ContactPage,
});
