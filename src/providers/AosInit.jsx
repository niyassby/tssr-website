"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Aos from "aos";
import "aos/dist/aos.css";

// Same settings as the original App.jsx. Refresh on every route change so
// newly rendered [data-aos] elements animate.
export default function AosInit() {
  const pathname = usePathname();

  useEffect(() => {
    Aos.init({ duration: 800, easing: "ease-in-out" });
  }, []);

  useEffect(() => {
    Aos.refreshHard();
  }, [pathname]);

  return null;
}
