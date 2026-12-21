import { useLocation } from "@tanstack/react-router";
import { navbarItems } from "@/lib/consts";
import { getNavbarLinkCurrent } from "./get-navbar-link-current";
import { NavbarLink } from "./navbar-link";
import { NavbarLinkGroup } from "./navbar-link-group";

export function NavbarNavigation() {
  const pathname = useLocation({select: location => location.pathname});
  return <NavbarNavigationLinks pathname={pathname} />;
}

export function NavbarNavigationLinks({ pathname = "" }: { pathname?: string }) {
  return (
    <NavbarLinkGroup
      pathname={pathname}
      aria-label="Main navigation"
      className="hidden items-center justify-center gap-x-6 self-stretch font-medium text-text-secondary min-[1200px]:flex"
    >
      {navbarItems.map(({ href, label }) => (
        <NavbarLink
          key={href}
          href={href}
          aria-current={getNavbarLinkCurrent(pathname, href)}
        >
          {label}
        </NavbarLink>
      ))}
    </NavbarLinkGroup>
  );
}
