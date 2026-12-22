import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import PageHero from "@/components/PageHero";
import PackageCards from "@/components/PackageCards";
import PlatformCards from "@/components/PlatformCards";
import ServiceIcon from "@/components/ServiceIcon";
import { TELEGRAM_URL } from "@/lib/contacts";
import { getCatalog } from "@/lib/products";
import { getSiteTexts, withTexts } from "@/lib/site-texts";
import { industryLandings, platformLandings } from "@/lib/landing-data";
import { services } from "@/lib/services-data";

export function generateMetadata(): Promise<Metadata> {
  return seoMeta("prices", "/prices");
}


// Prices come from /admin/products; the page re-reads them at most once a minute.
export const revalidate = 60;

export default async function PricesPage() {
  const [catalog, t] = await Promise.all([getCatalog(), getSiteTexts()]);
  const allServices = services.map((s) => withTexts(s, t));
  return (
    <main className="pt-28 pb-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <PageHero
          id="prices"
          variant="sage"
          label="Цены"
          title="Сколько стоят ответы на отзывы"
          lead="Там, где цену можно назвать заранее, мы её называем. Остальное считаем после разбора карточки или короткого брифа."
        />

        <h2 className="heading-md mb-6">Ответы на отдельных площадках</h2>
        <PlatformCards
          platforms={catalog.platforms}
          searchPlaceholder={t["services.search"]}
          customHint={t["services.custom.hint"]}
          customPrice={t["services.custom.price"]}
        />


        <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm">
          <span className="text-[var(--ink-muted)]">Подробнее о площадках:</span>
          {platformLandings.map((x) => (
            <Link key={x.slug} href={`/platforms/${x.slug}`} className="text-[var(--ink)] underline-offset-4 hover:underline">
              {x.name}
            </Link>
          ))}
        </div>

        <h2 className="heading-md mb-6 mt-20">{t["packages.title"]}</h2>
        <PackageCards packages={catalog.packages} extras={catalog.extras} />

        <h2 className="heading-md mb-6 mt-20">Подробнее об услугах</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {allServices.map((s, i) => (
            <AnimatedSection key={s.slug} delay={i * 80}>
              <div className="card-bg card-bg-hover paper-card flex h-full flex-col p-6">
                <div className="mb-3 flex items-center gap-3">
                  <ServiceIcon name={s.icon} className="h-5 w-5 text-[var(--ink)]" />
                  <h3 className="font-medium text-[var(--ink)]">{s.title}</h3>
                </div>
                <p className="mb-2 text-xl font-medium text-[var(--ink)]">{s.price}</p>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-[var(--ink-muted)]">{s.short}</p>
                <Link href={`/services/${s.slug}`} className="text-sm font-medium text-[var(--ink)] underline-offset-4 hover:underline">
                  Что входит →
                </Link>
              </div>
            </AnimatedSection>
          ))}
          <AnimatedSection delay={allServices.length * 80}>
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="card-bg card-bg-hover paper-card flex h-full flex-col p-6"
            >
              <div className="mb-3 flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-[var(--ink)]" aria-hidden="true" />
                <h3 className="font-medium text-[var(--ink)]">Остались вопросы?</h3>
              </div>
              <p className="mb-5 flex-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                Напишите нам в Telegram: подскажем, что подойдёт вашему бизнесу.
              </p>
              <span className="text-sm font-medium text-[var(--ink)]">Написать в Telegram ↗</span>
            </a>
          </AnimatedSection>
        </div>

        <h2 className="heading-md mb-6 mt-20">Для вашего бизнеса</h2>
        <div className="flex flex-wrap gap-2">
          {industryLandings.map((x) => (
            <Link key={x.slug} href={`/industries/${x.slug}`} className="btn-secondary btn-sm">
              {x.name}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
