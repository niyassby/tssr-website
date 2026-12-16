"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// The old site used HashRouter (https://tssrcouncil.com/#/events/123). Bookmarks, shared
// links and — most importantly — QR codes printed on existing event slips still use that
// format. Hash fragments never reach the server, so translate them on the client.
export default function LegacyHashRedirect() {
  const router = useRouter();

  useEffect(() => {
    const { hash } = window.location;
    if (hash.startsWith("#/")) {
      const target = hash.slice(1);
      // Only same-origin relative paths (blocks "#//evil.com" style open redirects).
      if (target.startsWith("/") && !target.startsWith("//") && !target.startsWith("/\\")) {
        router.replace(target);
      }
    }
  }, [router]);

  return null;
}
