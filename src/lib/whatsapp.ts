import { boutiqueContact } from "./boutique-contact";

export function whatsAppDraftUrl(message: string) {
  return `https://wa.me/${boutiqueContact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
