import type { NextConfig } from "next";

// Адреса, с которых разрешён dev-сервер (телефон / другой ПК в локальной сети).
// Задаётся в .env через DEV_ORIGINS=192.168.0.10,192.168.0.11 — в репозитории IP не хранится.
const devOrigins = (process.env.DEV_ORIGINS ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  allowedDevOrigins: devOrigins,
  // Compact self-contained build for VPS / Docker (npm start works from .next/standalone)
  output: "standalone",
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // One address for search engines: www.ratifyagency.com -> ratifyagency.com (works if nginx passes the Host header).
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.ratifyagency.com" }],
        destination: "https://ratifyagency.com/:path*",
        statusCode: 301,
      },
      // The map service became the main offer "Репутация на картах" (2026-12-10).
      { source: "/services/yandex-business", destination: "/services/reputation", permanent: true },
      // The ad budget calculator was removed (2026-12-15): it had nothing to do with reviews.
      { source: "/calculator", destination: "/prices", permanent: true },
      // Direct, SEO and audit were replaced by one service, listing management (2026-12-15).
      { source: "/services/yandex-direct", destination: "/services/listings", permanent: true },
      { source: "/services/seo", destination: "/services/listings", permanent: true },
      { source: "/services/audit", destination: "/services/listings", permanent: true },
      // Guarantees and FAQ became sections of one page "О нас" (2026-12-15).
      { source: "/guarantees", destination: "/about#guarantees", permanent: true },
      { source: "/faq", destination: "/about#faq", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          // Браузеры учитывают HSTS только по HTTPS, по http:// заголовок безвреден.
          // includeSubDomains намеренно не ставим.
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          // TODO: Content-Security-Policy — в Next.js нужен nonce для inline-скриптов,
          // делаем отдельной задачей, чтобы не сломать сайт.
        ],
      },
    ];
  },
};

export default nextConfig;
