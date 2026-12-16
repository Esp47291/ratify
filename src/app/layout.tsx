import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Onest } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import SiteChrome from "@/components/SiteChrome";
import SocialFloatingWidget from "@/components/SocialFloatingWidget";
import { EMAIL } from "@/lib/contacts";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

// Variable fonts, self-hosted by next/font: downloaded at build time, visitors never hit Google.
const onest = Onest({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-onest",
});

// The monospace font is the system one (only a few code labels in the admin use it): one font family less to download.

/**
 * Weak device or data saver: mark <html data-lite> before the first paint, so the CSS drops
 * blur and entrance animations and the review demo shows finished replies (globals.css, runReviewDemo.ts).
 */
const liteScript = `(function(){try{var n=navigator,c=n.connection||{};if(c.saveData||/2g$/.test(c.effectiveType||"")||(n.deviceMemory&&n.deviceMemory<=2)||(n.hardwareConcurrency&&n.hardwareConcurrency<=2))document.documentElement.setAttribute("data-lite","")}catch(e){}})();`;

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Поднять рейтинг | ratify",
    template: "%s | ratify",
  },
  description:
    "Поднимаем рейтинг на картах: отвечаем на отзывы в Яндекс Картах, 2ГИС, Google, на Авито и маркетплейсах и собираем отзывы настоящих гостей.",
  keywords:
    "ответы на отзывы, работа с отзывами, управление репутацией, репутация на картах, ответы на отзывы яндекс карты, ответы на отзывы 2гис, работа с негативными отзывами, ведение карточки яндекс карты, поднять рейтинг на картах, повысить рейтинг яндекс карты",
  // No canonical here: every public page sets its own (src/lib/seo.ts), otherwise pages inherit "/".
  openGraph: {
    title: "Поднять рейтинг | ratify",
    description: "Поднимаем рейтинг на картах: ответы на отзывы и отзывы настоящих гостей.",
    type: "website",
    siteName: "ratify",
    locale: "ru_RU",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "ratify",
  url: siteUrl,
  description:
    "Репутация заведений на картах: ответы на отзывы, отзывы настоящих гостей, сигнал о негативе. Ведение карточек в Яндекс Картах, 2ГИС и Google.",
  email: EMAIL,
  areaServed: { "@type": "Country", name: "Россия" },
  availableLanguage: "Russian",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={onest.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: liteScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body className="text-[var(--ink)] antialiased">
        {/* Space theme: fixed starfield behind every page (pure CSS, see globals.css) */}
        <div className="starfield" aria-hidden="true" />
        <SiteChrome
          header={<Header />}
          footer={
            <>
              <Footer />
              <ScrollToTop />
              <SocialFloatingWidget />
            </>
          }
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
