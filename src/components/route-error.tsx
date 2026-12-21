import { useRouter, useLocation } from "@tanstack/react-router";
import { Button } from "./ui/button";
export function RouteError() {
  const router = useRouter();
  const dress = useLocation({
    select: (l) => l.pathname.startsWith("/dresses/"),
  });
  return (
    <main className="mx-auto w-full max-w-2xl px-gutter py-section">
      <title>Temporarily unavailable | ANUSRI Collections</title>
      <h1 className="font-heading text-h2 text-burgundy">
        {dress ? "Dress temporarily unavailable" : "Temporarily unavailable"}
      </h1>
      <p role="alert" className="my-4">
        {navigator.onLine
          ? "We couldn’t load this page."
          : "You’re offline. Check your connection."}
      </p>
      <Button
        onClick={() => {
          void router.invalidate({
            filter: (match) => match.status === "error",
          });
        }}
      >
        Try again
      </Button>
    </main>
  );
}
