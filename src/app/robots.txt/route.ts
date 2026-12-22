const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

/**
 * robots.txt as plain text: Next's robots.ts has no field for Yandex's Clean-param.
 * Clean-param: the package buttons on /prices add ?package=… to the home page URL; Yandex treats these
 * as one page and stops spending crawl budget on the copies. Google ignores this line.
 */
const body = `User-Agent: *
Allow: /
Disallow: /api/
Disallow: /admin
Disallow: /r/
Disallow: /work/
Clean-param: package /

Sitemap: ${siteUrl}/sitemap.xml
`;

export function GET() {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
