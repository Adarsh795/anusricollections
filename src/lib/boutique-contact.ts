const coordinates = "17.3929671%2C78.4402887";

const phone = "+91 91219 69139";

export const boutiqueContact = {
  phone,
  phoneHref: `tel:${phone.replaceAll(" ", "")}`,
  whatsappNumber: phone.replace(/\D/g, ""),
  instagram: "https://www.instagram.com/anusri.collection/",
  address:
    "12-2-826/A/40, LIC Colony, Mehedipatnam, Hyderabad, Telangana - 500028, India",
  days: "Monday – Friday",
  hours: "10:00 AM – 6:00 PM",
  directions: `https://www.google.com/maps/dir/?api=1&destination=${coordinates}`,
  embedUrl: `https://maps.google.com/maps?q=${coordinates}&z=17&output=embed`,
};
