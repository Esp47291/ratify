import type { CSSProperties } from "react";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import Landscape from "@/components/Landscape";
import PackageCards from "@/components/PackageCards";
import RequestForm from "@/components/home/RequestForm";
import { EMAIL, EMAIL_MAILTO, PHONE_DISPLAY, PHONE_TEL, TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/contacts";
import { OFFER_TITLE } from "@/lib/offer-data";
import { getCatalog } from "@/lib/products";
import { processSteps } from "@/lib/services-data";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

// Prices come from /admin/products; the page re-reads them at most once a minute.
export const revalidate = 60;

// Owner's order (2026-12-15): what we do, how we do it, then the request form. Nothing else.
export default async function HomePage() {
  const catalog = await getCatalog();
  return (
    <main className="overflow-x-clip">
      {/* HERO */}
      <section className="relative isolate overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
        <Landscape id="hero" variant="meadow" className="absolute inset-0 -z-10 h-full w-full" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-24 bg-gradient-to-b from-transparent to-white" aria-hidden="true" />

        <div className="mx-auto max-w-[1240px] px-5 text-center sm:px-8">
          <h1 className="heading-xl rise mx-auto max-w-[16ch]">{OFFER_TITLE}</h1>
          <p className="lead rise mx-auto mt-6 max-w-[56ch]" style={delay(90)}>
            Разбираемся с негативными отзывами.
          </p>
          <div className="rise mt-9 flex flex-col justify-center gap-3 sm:flex-row" style={delay(180)}>
            <a href="#request" className="btn-primary sm:min-w-[200px]">
              Оставить заявку
            </a>
            <a href="#services" className="btn-secondary sm:min-w-[200px]">
              Услуги и цены
            </a>
          </div>
        </div>
      </section>

      {/* WHAT WE DO: services and prices from /admin/products */}
      <section id="services" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <span className="section-label">Услуги</span>
            <h2 className="heading-lg">Что мы делаем</h2>
            <p className="lead mt-5 max-w-[52ch]">
              Цену пакета называем после разбора карточки: она зависит от числа точек и потока отзывов.
            </p>
          </div>
          <PackageCards {...catalog} />
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-white pb-24 sm:pb-32">
        <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <span className="section-label">Как мы работаем</span>
            <h2 className="heading-lg max-w-[14ch]">Как мы это делаем</h2>
            <p className="lead mt-5 max-w-[40ch]">
              Работаем только с отзывами настоящих гостей: не пишем и не покупаем отзывы.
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

      {/* CONTACT */}
      <section id="request" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
          <div className="lg:py-6 lg:pr-8">
            <h2 className="heading-lg">Оставить заявку</h2>
            <p className="lead mb-10 mt-5 max-w-[44ch]">
              Пришлите ссылку на карточку заведения: посмотрим отзывы без ответа и предложим подходящий пакет.
            </p>
            <RequestForm
              packages={[...catalog.packages, ...catalog.platforms].map(({ slug, title }) => ({ slug, title }))}
            />
          </div>

          <div className="relative isolate flex min-h-[480px] flex-col justify-between overflow-hidden rounded-[28px] p-6 sm:p-10">
            <Landscape id="contact" variant="dawn" className="absolute inset-0 -z-10 h-full w-full" />
            <p className="max-w-[18ch] text-[clamp(1.75rem,3.2vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[var(--ink)]">
              Удобнее написать сразу? Мы на связи.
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

    </main>
  );
}
