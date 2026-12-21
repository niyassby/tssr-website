/** @type {import('next').NextConfig} */
const isDev = process.env.NODE_ENV !== "production";

// O9: the "Study Centre Login" button and hall-ticket QR codes need the portal URL.
if (!isDev && !process.env.NEXT_PUBLIC_APP_URL) {
  console.warn("\n[tssr-website] NEXT_PUBLIC_APP_URL is not set: \"Study Centre Login\" will point to /login.\n");
}

// Content-Security-Policy (O15). Next.js injects inline scripts, so 'unsafe-inline' is needed without nonces;
// the policy still blocks scripts, frames, plugins and form posts from any other origin.
// connect-src/img-src allow https: because API images (gallery, student photos) are served from storage hosts.
const contentSecurityPolicy = [
  "default-src 'self'",
  // 'wasm-unsafe-eval' allows WebAssembly only (not eval): @react-pdf/renderer lays out pages with
  // yoga-layout WASM. Without it the hall-ticket and event-slip PDFs never render.
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'${isDev ? " 'unsafe-eval'" : ""} https://checkout.razorpay.com https://*.razorpay.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  // data:/blob: — react-pdf fetches its embedded WASM and images (QR code) from data: URLs.
  `connect-src 'self' https: data: blob:${isDev ? " ws: http://localhost:*" : ""}`,
  "frame-src 'self' blob: https://*.razorpay.com https://www.google.com https://maps.google.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(self \"https://checkout.razorpay.com\")" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "img.freepik.com" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Old misspelt URL (kept working for existing links and printed material).
      { source: "/stage-franchise", destination: "/state-franchise", permanent: true },
    ];
  },
};

export default nextConfig;
