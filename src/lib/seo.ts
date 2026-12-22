import type { Metadata } from "next";

/** Shared SEO bits. Titles and descriptions are written for real search queries about reviews and reputation. */
export const SITE_NAME = "ratify";

/**
 * Yandex Metrika counter number (from the owner's Metrika account). null = counter is off.
 * Yandex also uses Metrika visits to find and recrawl pages faster.
 */
export const METRIKA_ID: number | null = 115280664;

/**
 * Metadata for one public page: own title, description, canonical URL and Open Graph.
 * Without an own canonical a page inherits "/" from the layout, and search engines may treat it as a copy of the home page.
 * Open Graph is not deep-merged by Next.js, so every page passes the full object.
 */
export function pageMeta({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** true: use the title as is, without the " | ratify" suffix from the layout template. */
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: SITE_NAME,
      locale: "ru_RU",
    },
  };
}

/**
 * Metadata from the owner's texts in /admin/texts ("Поиск" section): key seo.<pageId>.title / .description.
 * The home page title is used as is; other titles get " | ratify" from the layout template.
 */
export async function seoMeta(pageId: string, path: string): Promise<Metadata> {
  const { getSiteTexts } = await import("@/lib/site-texts");
  const t = await getSiteTexts();
  return {
    ...pageMeta({
      title: t[`seo.${pageId}.title`],
      description: t[`seo.${pageId}.description`],
      path,
      absoluteTitle: pageId === "home",
    }),
    keywords: t["seo.keywords"],
  };
}
