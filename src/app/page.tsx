import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import Landscape from "@/components/Landscape";
import PackageCards from "@/components/PackageCards";
import PlatformCards from "@/components/PlatformCards";
import RequestForm from "@/components/home/RequestForm";
import ReviewDemo from "@/components/review-demo/ReviewDemo";
import Waves from "@/components/Waves";
import { EMAIL, EMAIL_MAILTO, TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/contacts";
import { getCatalog } from "@/lib/products";
import { seoMeta } from "@/lib/seo";
import { services } from "@/lib/services-data";
import { getSiteTexts, lines, withTexts } from "@/lib/site-texts";


// Title and description: /admin/texts, section "Поиск".
export function generateMetadata(): Promise<Metadata> {
  return seoMeta("home", "/");
}

// Prices come from /admin/products, texts from /admin/texts; the page re-reads them at most once a minute.
export const revalidate = 60;

const STEP_COUNT = 4;

// Service tiles are light "paper" plates, like the per-platform price cards they link to.
const tileClass = "lift flex h-full flex-col rounded-xl border paper-card p-5";
const tileLinkClass = "mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink)]";

// Owner's order (2026-12-15): per-platform services, how we do it, packages, then the request form.
export default async function HomePage() {
  const [catalog, t] = await Promise.all([getCatalog(), getSiteTexts()]);
  const steps = Array.from({ length: STEP_COUNT }, (_, i) => ({
    title: t[`process.step${i + 1}.title`],
    desc: t[`process.step${i + 1}.desc`],
  })).filter((step) => step.title);

  return (
    <main className="overflow-x-clip">
      {/* HERO */}
      <section className="relative isolate overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
        <Landscape id="hero" variant="meadow" className="absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-[var(--bg)]" aria-hidden="true" />
        <span className="shooting-star -z-10 left-[12%] top-[18%]" aria-hidden="true" />

        <div className="mx-auto max-w-[1240px] px-5 text-center sm:px-8">
          <h1 className="heading-xl rise mx-auto max-w-[16ch]">{t["hero.title"]}</h1>
          <p className="lead rise mx-auto mt-6 max-w-[56ch] whitespace-pre-line">{t["hero.lead"]}</p>
          <div className="rise mt-10 sm:mt-12" style={{ "--d": "180ms" } as CSSProperties}>
            <ReviewDemo />
          </div>
        </div>
      </section>

      {/* WHAT WE DO: per-platform services, prices from /admin/products */}
      <section id="services" className="relative isolate scroll-mt-24 overflow-hidden py-24 sm:py-32">
        <Waves id="services" variant="pink" className="absolute inset-0 -z-10" />
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="reveal mb-8 max-w-2xl">
            <span className="section-label">{t["services.label"]}</span>
            <h2 className="heading-lg">{t["services.title"]}</h2>
            <p className="lead mt-5 max-w-[52ch] whitespace-pre-line">{t["services.lead"]}</p>
          </div>
          <ul className="reveal mb-14 grid gap-3 md:grid-cols-3">
            <li>
              <a href="#platforms" className={tileClass}>
                <span className="font-medium text-[var(--ink)]">{t["services.answers.title"]}</span>
                <span className="mt-2 flex-1 whitespace-pre-line text-sm leading-snug text-[var(--ink-muted)]">
                  {t["services.answers.desc"]}
                </span>
                <span className={tileLinkClass}>
                  Цены по площадкам <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </li>
            {services.map((base) => withTexts(base, t)).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={tileClass}>
                  <span className="font-medium text-[var(--ink)]">{s.title}</span>
                  <span className="mt-2 flex-1 text-sm leading-snug text-[var(--ink-muted)]">{s.short}</span>
                  <span className={tileLinkClass}>
                    Что входит <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <h3 id="platforms" className="mb-4 scroll-mt-24 text-xl font-medium text-[var(--ink)]">
            {t["services.platforms.title"]}
          </h3>
          <PlatformCards
            platforms={catalog.platforms}
            searchPlaceholder={t["services.search"]}
            customHint={t["services.custom.hint"]}
            customPrice={t["services.custom.price"]}
          />
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative isolate overflow-hidden py-24 sm:py-32">
        <Waves id="process" variant="green" className="absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <span className="section-label">{t["process.label"]}</span>
            <h2 className="heading-lg max-w-[14ch]">{t["process.title"]}</h2>
            <p className="lead mt-5 max-w-[40ch] whitespace-pre-line">{t["process.lead"]}</p>
          </div>
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {steps.map((step, i) => (
              <li key={i} className="reveal border-t border-[var(--ink)] pb-10 pt-5">
                <span className="mono text-sm text-[var(--ink-subtle)]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-xl font-medium text-[var(--ink)]">{step.title}</h3>
                <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-[var(--ink-muted)]">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* HONEST: for people who came looking for fake reviews; texts in /admin/texts */}
      <section id="honest" className="relative isolate scroll-mt-24 py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="reveal rounded-[28px] border border-[var(--border-strong)] bg-[var(--surface)] p-8 sm:p-12">
            <h2 className="heading-md max-w-[30ch]">{t["honest.title"]}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-3">
              {lines(t["honest.items"]).map((item, i) => (
                <li key={i} className="border-t border-[var(--border-strong)] pt-4 text-[15px] leading-relaxed text-[var(--ink-muted)]">
                  {item}
                </li>
              ))}
            </ul>
            <a href="#request" className="btn-primary mt-8 inline-flex">
              {t["honest.cta"]}
            </a>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      {(catalog.packages.length > 0 || catalog.extras.length > 0) && (
        <section id="packages" className="relative isolate scroll-mt-24 overflow-hidden py-24 sm:py-32">
          <Waves id="packages" variant="mix" className="absolute inset-0 -z-10" />
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
            <div className="reveal mb-8 max-w-2xl">
              <span className="section-label">{t["packages.label"]}</span>
              <h2 className="heading-lg">{t["packages.title"]}</h2>
              <p className="lead mt-5 max-w-[52ch] whitespace-pre-line">{t["packages.lead"]}</p>
            </div>
            <PackageCards packages={catalog.packages} extras={catalog.extras} />
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section id="request" className="relative isolate scroll-mt-24 overflow-hidden py-24 sm:py-32">
        <Waves id="request" variant="pink" className="absolute inset-0 -z-10" />
        <div className="mx-auto grid max-w-[1240px] gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
          <div className="reveal lg:py-6 lg:pr-8">
            <h2 className="heading-lg">{t["request.title"]}</h2>
            <p className="lead mb-10 mt-5 max-w-[44ch] whitespace-pre-line">{t["request.lead"]}</p>
            <RequestForm
              packages={[...catalog.packages, ...catalog.platforms].map(({ slug, title }) => ({ slug, title }))}
            />
          </div>

          <div className="relative isolate flex min-h-[480px] flex-col overflow-hidden rounded-[28px] p-6 sm:p-10">
            <Landscape id="contact" variant="dawn" className="absolute inset-0 -z-10 h-full w-full" />
            <p className="max-w-[18ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
              {t["request.panel"]}
            </p>
            <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-[var(--ink-muted)]">{t["request.panelNote"]}</p>
            <ul className="mt-auto space-y-2 pt-10">
              {[
                { icon: Mail, name: "Почта", label: EMAIL, href: EMAIL_MAILTO, external: false },
                { icon: MessageCircle, name: "Telegram", label: TELEGRAM_HANDLE, href: TELEGRAM_URL, external: true },
              ].map(({ icon: Icon, name, label, href, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-3 rounded-xl border border-[var(--border-strong)] bg-white/80 px-4 py-3 text-[15px] text-[var(--ink)] backdrop-blur-md transition-colors hover:bg-white/85"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="flex min-w-0 flex-col">
                      <span className="text-xs text-[var(--ink-muted)]">{name}</span>
                      <span className="truncate">{label}</span>
                    </span>
                    {external && <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

    </main>
  );
}
