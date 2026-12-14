"use client";

// Pages are statically generated, so a server-rendered year would only change on the next build.
// Render the visitor's current year on the client (the server value is the build year).
export default function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
