const collectionLinks = [
  { label: "Sarees", href: "/sarees" },
  { label: "Dresses", href: "/dresses" },
  { label: "Fabrics", href: "/fabrics" },
  { label: "Beads", href: "/beads" },
] as const;

export const navbarItems = [
  { label: "Home", href: "/" },
  ...collectionLinks,
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
] as const;
