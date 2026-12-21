import { BrandLogo } from "@/components/brand-logo";
import Link from "@/components/link";

export function NavbarLogo() {
  return (
    <Link
      href="/"
      aria-label="Anusri Collections home"
      className="min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <BrandLogo className="text-[#800022]" />
    </Link>
  );
}
