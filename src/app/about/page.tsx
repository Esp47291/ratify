import type { Metadata } from "next";
import Link from "next/link";
import AnimatedSection from "@/components/AnimatedSection";
import ServiceCta from "@/components/ServiceCta";
import ServiceIcon from "@/components/ServiceIcon";
import { services } from "@/lib/services-data";
import { getSiteTexts, withTexts } from "@/lib/site-texts";

export const metadata: Metadata = {
  title: "О нас",
  description: "ratify — репутация бизнеса на картах: ответы на отзывы и ведение карточек в Яндекс Картах, 2ГИС и Google.",
};

const approach = [
  {
    title: "Сначала смотрим карточку",
    text: "Прежде чем назвать цену, смотрим отзывы без ответа, рейтинг и данные заведения на картах.",
  },
  {
    title: "Только настоящие отзывы",
    text: "Отвечаем на отзывы и помогаем собирать новые от настоящих гостей. Не пишем и не покупаем отзывы.",
  },
  {
    title: "Показываем, что сделано",
    text: "Раз в неделю присылаем отчёт: сколько пришло отзывов, что мы ответили и на что жалуются гости.",
  },
];

// Service texts can change in /admin/texts.
export const revalidate = 60;

export default async function AboutPage() {
  const t = await getSiteTexts();
  return (
    <main className="pt-28 pb-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="section-label">О компании</span>
            <h1 className="text-4xl sm:text-5xl font-bold text-zinc-900 mb-6">
              ratify — <span className="gradient-text">репутация на картах</span>
            </h1>
            <p className="text-zinc-500 max-w-2xl mx-auto text-lg leading-relaxed">
              Ведём карточки бизнеса в Яндекс Картах, 2ГИС и Google: отвечаем на отзывы, помогаем собирать
              отзывы настоящих клиентов и следим, чтобы карточка была в порядке.
            </p>
          </div>
        </AnimatedSection>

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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {approach.map((a, i) => (
            <AnimatedSection key={a.title} delay={i * 80}>
              <div className="card-bg rounded-xl p-6 h-full">
                <h3 className="font-bold text-zinc-900 mb-2">{a.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{a.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <div className="text-center">
          <ServiceCta label="Обсудить задачу" />
        </div>
      </div>
    </main>
  );
}
