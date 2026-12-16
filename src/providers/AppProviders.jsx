"use client";

import QueryProvider from "./QueryProvider";
import AosInit from "./AosInit";
import LegacyHashRedirect from "./LegacyHashRedirect";
import { Toaster } from "@/components/ui/sonner";

export default function AppProviders({ children }) {
  return (
    <QueryProvider>
      <LegacyHashRedirect />
      <AosInit />
      {children}
      <Toaster />
    </QueryProvider>
  );
}
