import { lazy, Suspense } from "react";
import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router";
import { CartDrawer } from "@/features/cart/components/cart-items";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar/navbar";
import Container from "@/components/container";
const Devtools = import.meta.env.DEV ? lazy(() => import("../devtools")) : null;
export const Route = createRootRoute({ component: Layout });
function Layout() {
  return (
    <>
      <HeadContent />
      <Container>
        <Navbar />
        <Outlet />
        <Footer />
        <CartDrawer />
      </Container>
      {Devtools && (
        <Suspense fallback={null}>
          <Devtools />
        </Suspense>
      )}
    </>
  );
}
