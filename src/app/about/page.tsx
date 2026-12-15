import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, ChevronDown, X } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import ServiceCta from "@/components/ServiceCta";
import ServiceIcon from "@/components/ServiceIcon";
import { aboutApproach, guaranteePromises, parseFaq } from "@/lib/about-data";
import { services } from "@/lib/services-data";
import { getSiteTexts, lines, withTexts } from "@/lib/site-texts";

export const metadata: Metadata = {
  title: "О нас",
  description:
    "ratify — репутация бизнеса на картах: кто мы, что гарантируем и ответы на частые вопросы.",
};

// Texts can change in /admin/texts.
export const revalidate = 60;

const sectionNav = [
  { href: "#about", label: "О нас" },
  { href: "#guarantees", label: "Гарантии" },
  { href: "#faq", label: "Частые вопросы" },
];

export default async function AboutPage() {
  const t = await getSiteTexts();
  const faq = parseFaq(t["faq.items"]);

  return (
    <main className="pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About */}
        <section id="about" className="scroll-mt-28">
          <AnimatedSection>
            <div className="text-center mb-8">
              <span className="section-label">О нас</span>
              <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-6">{t["about.title"]}</h1>
              <p className="text-zinc-500 max-w-2xl mx-auto text-lg leading-relaxed whitespace-pre-line">
                {t["about.lead"]}
              </p>
            </div>
          </AnimatedSection>

          <nav aria-label="Разделы страницы" className="mb-16 flex flex-wrap justify-center gap-2">
            {sectionNav.map((s) => (
              <a
                key={s.href}
                href={s.href}
                className="rounded-full border border-zinc-200 px-4 py-2 text-sm text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
              >
                {s.label}
              </a>
            ))}
          </nav>

          <AnimatedSection>
            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Чем занимаемся</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-16">
            {services.map((base) => withTexts(base, t)).map((s, i) => (
              <AnimatedSection key={s.slug} delay={i * 80}>
                <Link href={`/services/${s.slug}`} className="card-bg card-bg-hover rounded-xl p-6 flex gap-4 h-full">
                  <div className="w-11 h-11 rounded-xl bg-teal-50 text-[var(--accent)] flex items-center justify-center flex-shrink-0">
                    <ServiceIcon name={s.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 mb-1">{s.title}</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed">{s.short}</p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <h2 className="text-2xl font-bold text-zinc-900 mb-6">Как мы подходим к работе</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-24">
            {aboutApproach.map((_, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="card-bg rounded-xl p-6 h-full">
                  <h3 className="font-bold text-zinc-900 mb-2">{t[`about.approach${i + 1}.title`]}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed whitespace-pre-line">
                    {t[`about.approach${i + 1}.text`]}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* Guarantees */}
        <section id="guarantees" className="scroll-mt-28 mb-24">
          <AnimatedSection>
            <div className="text-center mb-10">
              <span className="section-label">Гарантии</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 mb-5">{t["guarantees.title"]}</h2>
              <p className="text-zinc-500 max-w-2xl mx-auto leading-relaxed whitespace-pre-line">
                {t["guarantees.lead"]}
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
            {guaranteePromises.map((_, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="card-bg rounded-xl p-6 h-full">
                  <CheckCircle className="w-6 h-6 text-[var(--accent)] mb-3" />
                  <h3 className="font-bold text-zinc-900 mb-2">{t[`guarantees.promise${i + 1}.title`]}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed whitespace-pre-line">
                    {t[`guarantees.promise${i + 1}.text`]}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <div className="card-bg rounded-xl p-8">
              <h3 className="text-xl font-bold mb-4">Чего мы не обещаем</h3>
              <ul className="space-y-3">
                {lines(t["guarantees.not"]).map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-zinc-600">
                    <X className="w-4 h-4 mt-0.5 flex-shrink-0 text-zinc-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-zinc-500 leading-relaxed mt-5 whitespace-pre-line">{t["guarantees.note"]}</p>
            </div>
          </AnimatedSection>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-28 mb-16">
          <AnimatedSection>
            <div className="text-center mb-10">
              <span className="section-label">Вопросы</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900">Частые вопросы</h2>
            </div>
          </AnimatedSection>

          <div className="faq-two-col">
            {faq.map((f) => (
              <details key={f.q} className="card-bg rounded-xl group">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 py-4">
                  <span className="font-semibold text-zinc-900 text-sm">{f.q}</span>
                  <ChevronDown className="w-4 h-4 flex-shrink-0 text-zinc-400 transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-4 text-sm text-zinc-500 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="text-center">
          <p className="text-zinc-500 mb-4">Не нашли ответ? Задайте вопрос.</p>
          <ServiceCta label="Задать вопрос" />
        </div>
      </div>
    </main>
  );
}
