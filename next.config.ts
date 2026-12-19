import type { NextConfig } from "next";

// Basic security headers for every page and file. They do not restrict
// scripts, styles or the Google Maps embed on the contact page; a full
// Content-Security-Policy is left out (see docs/handover.md).
const securityHeaders = [
  // Files are only used as the type the server says they are.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Other websites cannot show these pages in a frame.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Other websites see only the domain a visitor came from, not the page.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Browser features the site never uses stay switched off, also for the
  // embedded map.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  images: {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
