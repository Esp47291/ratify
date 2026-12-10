import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone, Send } from "lucide-react";
import DotArt, { type DotArtShape } from "@/components/DotArt";
import ExitIntentModal from "@/components/ExitIntentModal";
import Landscape from "@/components/Landscape";
import PackageCards from "@/components/PackageCards";
import FaqList from "@/components/home/FaqList";
import RequestForm from "@/components/home/RequestForm";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import { EMAIL, EMAIL_MAILTO, PHONE_DISPLAY, PHONE_TEL, TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/contacts";
import { OFFER_TITLE, offerFeatures } from "@/lib/offer-data";
import { faqs, processSteps, services } from "@/lib/services-data";

// Other services stay available, the main offer leads the page.
const otherServices = services.filter((svc) => svc.slug !== "reputation");

// Boundaries the owner set on 2026-11-22: real guests only, same link for everyone, no hidden negative.
const principles: { shape: DotArtShape; title: string; desc: string }[] = [
  {
    shape: "shield",
    title: "Только настоящие гости",
    desc: "Не пишем и не покупаем отзывы, не создаём аккаунты и не даём бонусов за отзыв.",
  },
  {
    shape: "chat",
    title: "Всем гостям одинаково",
    desc: "Ссылку на карточку видят все гости, а не только довольные. Решение оставить отзыв за гостем.",
  },
  {
    shape: "report",
    title: "Негатив не прячем",
    desc: "На честный негатив отвечаем по делу, а о низких оценках вы узнаёте сразу, чтобы успеть исправить.",
  },
];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      <ExitIntentModal />

      {/* HERO */}
      <section className="relative isolate overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
        <Landscape id="hero" variant="meadow" className="absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-white" aria-hidden="true" />

        <div className="mx-auto max-w-[1240px] px-5 text-center sm:px-8">
          <h1 className="heading-xl rise mx-auto max-w-[16ch]">{OFFER_TITLE}</h1>
          <p className="lead rise mx-auto mt-6 max-w-[56ch]" style={delay(90)}>
            Отвечаем на отзывы в Яндекс Картах и 2ГИС, собираем отзывы настоящих гостей через QR-бота и сразу сообщаем
            вам о негативе в Telegram. Раз в месяц присылаем отчёт.
          </p>
          <div className="rise mt-9 flex flex-col justify-center gap-3 sm:flex-row" style={delay(180)}>
            <a href="#request" className="btn-primary min-w-[200px]">
              Оставить заявку
            </a>
            <a href="#packages" className="btn-secondary min-w-[200px]">
              Посмотреть пакеты
            </a>
          </div>

          <ul className="rise mx-auto mt-16 grid max-w-[1040px] gap-3 text-left sm:mt-24 sm:grid-cols-2 lg:grid-cols-4" style={delay(320)}>
            {offerFeatures.map((f, i) => (
              <li
                key={f.title}
                className="rounded-[var(--round-lg)] border border-white/70 bg-white/70 p-5 backdrop-blur-md"
              >
                <span className="mono text-sm text-[var(--ink-subtle)]">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="mt-4 text-[17px] font-medium text-[var(--ink)]">{f.title}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-muted)]">{f.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="section-label">Пакеты</span>
            <h2 className="heading-lg">Выберите, с чего начать</h2>
            <p className="lead mt-5 max-w-[52ch]">
              Точную стоимость называем после разбора карточки: она зависит от числа точек и потока отзывов.
            </p>
          </div>
          <PackageCards />
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-white pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <span className="section-label">Как мы работаем</span>
            <h2 className="heading-lg max-w-[14ch]">От заявки до первого отчёта</h2>
            <p className="lead mt-5 max-w-[40ch]">
              Сначала смотрим вашу карточку, потом называем стоимость. Никаких работ без согласованного плана.
            </p>
          </div>
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {processSteps.map((step, i) => (
              <li key={step.title} className="border-t border-[var(--ink)] pb-10 pt-5">
                <span className="mono text-sm text-[var(--ink-subtle)]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-xl font-medium text-[var(--ink)]">{step.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-muted)]">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PRINCIPLES + FAQ (dark) */}
      <section className="section-dark py-24 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-label">Принципы</span>
            <h2 className="heading-lg">Только легальная работа с отзывами</h2>
            <p className="mt-5 text-lg leading-relaxed text-[var(--night-muted)]">
              Карты находят и удаляют заказные отзывы. Поэтому мы работаем только с тем, что написали
              настоящие гости.
            </p>
            <Link href="/guarantees" className="btn-secondary btn-sm mt-8">
              Что мы гарантируем
            </Link>
          </div>

          <ul className="mt-16 grid gap-3 md:grid-cols-3">
            {principles.map((p) => (
              <li
                key={p.title}
                className="rounded-[var(--round-lg)] border border-[var(--night-line)] bg-[var(--night-raised)] p-6"
              >
                <DotArt shape={p.shape} className="mx-auto mb-6 h-40 w-full max-w-[260px]" />
                <h3 className="text-lg font-medium text-[var(--night-ink)]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[var(--night-muted)]">{p.desc}</p>
              </li>
            ))}
          </ul>

          <div className="mt-28 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div>
              <h2 className="heading-lg">Частые вопросы</h2>
              <p className="mt-5 max-w-[36ch] text-lg leading-relaxed text-[var(--night-muted)]">
                Не нашли ответ? Спросите в Telegram, ответим по делу.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-inverse btn-sm">
                  Задать вопрос
                </a>
                <Link href="/faq" className="btn-secondary btn-sm">
                  Все вопросы
                </Link>
              </div>
            </div>
            <FaqList items={faqs} />
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="request" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
          <div className="lg:py-6 lg:pr-8">
            <h2 className="heading-lg">Заявка на подключение</h2>
            <p className="lead mb-10 mt-5 max-w-[44ch]">
              Пришлите ссылку на карточку заведения: посмотрим отзывы без ответа и предложим подходящий пакет.
            </p>
            <RequestForm />
          </div>

          <div className="relative isolate flex min-h-[480px] flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-10">
            <Landscape id="contact" variant="dawn" className="absolute inset-0 -z-10 h-full w-full" />
            <p className="max-w-[18ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
              Сначала посмотрим карточку, потом назовём стоимость.
            </p>
            <ul className="mt-10 space-y-2">
              {[
                { icon: Phone, label: PHONE_DISPLAY, href: PHONE_TEL, external: false },
                { icon: Mail, label: EMAIL, href: EMAIL_MAILTO, external: false },
                { icon: MessageCircle, label: TELEGRAM_HANDLE, href: TELEGRAM_URL, external: true },
              ].map(({ icon: Icon, label, href, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex items-center gap-3 rounded-xl border border-white/70 bg-white/60 px-4 py-3 text-[15px] text-[var(--ink)] backdrop-blur-md transition-colors hover:bg-white/85"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 truncate">{label}</span>
                    {external && <ArrowUpRight className="ml-auto h-4 w-4 opacity-50" aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="border-t border-[var(--border)] bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <ServicesShowcase
            items={otherServices}
            label="Ещё мы делаем"
            title="Реклама, поиск и аудит"
            lead="Если заведению нужны не только карты: настроим Яндекс.Директ, займёмся SEO или разберём сайт."
          />
        </div>
      </section>
    </main>
  );
}
