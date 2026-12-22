import Link from "next/link";
import { CheckCircle } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import PageHero from "@/components/PageHero";
import ServiceCta from "@/components/ServiceCta";
import type { LandscapeVariant } from "@/components/Landscape";
import type { Landing } from "@/lib/landing-data";

export interface LandingLink {
  href: string;
  name: string;
  /** Small text under the name, e.g. a price. */
  meta?: string;
}

/**
 * One landing page: hero, what people write about, how we answer, related links, FAQ and the request button.
 * Used by /industries/<slug> and /platforms/<slug>.
 */
export default function LandingView({
  page,
  heroId,
  variant,
  price,
  relatedTitle,
  related,
  moreHref,
  moreLabel,
}: {
  page: Landing;
  heroId: string;
  variant: LandscapeVariant;
  /** Price line under the lead (platform pages). */
  price?: string;
  relatedTitle: string;
  related: LandingLink[];
  moreHref: string;
  moreLabel: string;
}) {
  return (
    <main className="pt-28 pb-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <PageHero id={heroId} variant={variant} label={page.label} title={page.h1} lead={page.lead}>
          {price ? <p className="mt-5 text-xl font-medium text-[var(--ink)]">{price}</p> : null}
          <div className="mt-7 flex flex-wrap gap-3">
            <ServiceCta label="Оставить заявку" serviceTitle={page.serviceTitle} />
            <Link href="/prices" className="btn-secondary">
              Все цены
            </Link>
          </div>
        </PageHero>

        <div className="mx-auto max-w-4xl">
          <AnimatedSection>
            <h2 className="heading-md mb-6">{page.topicsTitle}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {page.topics.map((topic) => (
                <div key={topic.title} className="card-bg paper-card p-6">
                  <h3 className="mb-2 font-medium text-[var(--ink)]">{topic.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{topic.desc}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="card-bg paper-card mt-12 p-8">
              <h2 className="heading-md mb-6">Как мы работаем</h2>
              <ul className="space-y-3">
                {page.approach.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--ink)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-[var(--ink-muted)]">{page.note}</p>
            </div>
          </AnimatedSection>

          {related.length > 0 ? (
            <AnimatedSection>
              <h2 className="heading-md mb-6 mt-16">{relatedTitle}</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {related.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="card-bg card-bg-hover paper-card flex h-full flex-col p-5">
                      <span className="font-medium text-[var(--ink)]">{link.name}</span>
                      {link.meta ? <span className="mt-1 text-sm text-[var(--ink-muted)]">{link.meta}</span> : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          ) : null}

          {page.faq.length > 0 ? (
            <AnimatedSection>
              <h2 className="heading-md mb-6 mt-16">Частые вопросы</h2>
              <div className="space-y-3">
                {page.faq.map((item) => (
                  <div key={item.q} className="card-bg paper-card p-6">
                    <h3 className="mb-2 font-medium text-[var(--ink)]">{item.q}</h3>
                    <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{item.a}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          ) : null}

          <div className="mt-16 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <ServiceCta label="Оставить заявку" serviceTitle={page.serviceTitle} />
            <Link href={moreHref} className="btn-secondary">
              {moreLabel}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

/** Grid of links for the hub pages /industries and /platforms. */
export function LandingHub({
  heroId,
  variant,
  label,
  title,
  lead,
  links,
}: {
  heroId: string;
  variant: LandscapeVariant;
  label: string;
  title: string;
  lead: string;
  links: LandingLink[];
}) {
  return (
    <main className="pt-28 pb-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <PageHero id={heroId} variant={variant} label={label} title={title} lead={lead} />
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="card-bg card-bg-hover paper-card flex h-full flex-col p-6">
                <span className="font-medium text-[var(--ink)]">{link.name}</span>
                {link.meta ? <span className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{link.meta}</span> : null}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <ServiceCta label="Оставить заявку" />
        </div>
      </div>
    </main>
  );
}
