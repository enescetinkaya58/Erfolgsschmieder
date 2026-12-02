import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Seite lädt keine Fremdhosts (Schriften via next/font selbst gehostet, API-Aufrufe nur serverseitig).
// shortcut: 'unsafe-inline' für Scripts, weil Next ohne Nonce inline Skripte nutzt; bei Bedarf auf Nonce-CSP umstellen.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    qualities: [100, 75],
  },
  // Alte Referenzen-Seite: auf das Vorgehen umleiten, bis echte Fallstudien vorliegen
  async redirects() {
    return [{ source: "/referenzen", destination: "/vorgehen", permanent: false }];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
