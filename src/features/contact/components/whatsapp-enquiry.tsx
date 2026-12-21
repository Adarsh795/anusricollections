import { MessageCircle } from "lucide-react";
import { PrimaryLink } from "@/components/primary-link";
import SectionEyebrow from "@/features/home/components/section-eyebrow";
import { action, chat, external, heading, section } from "./contact-config";

export function WhatsAppEnquiry() {
  return (
  <section className="bg-muted-rose/15">
    <div className={`${section} max-w-3xl space-y-4 text-center`}>
      <MessageCircle aria-hidden className="mx-auto size-8 text-burgundy" />
      <SectionEyebrow>Just a message away</SectionEyebrow>
      <h2 className={heading}>Have Something in Mind? Let’s Talk.</h2>
      <p>Found a saree you love? Looking for a particular dress or fabric?</p>
      <p>Send us a message on WhatsApp. Share your ideas, ask about our collections, or enquire about a product.</p>
      <p>No forms. No complications. Just a conversation.</p>
      <PrimaryLink href={chat} {...external} className={action}>Chat on WhatsApp</PrimaryLink>
    </div>
  </section>
  );
}
