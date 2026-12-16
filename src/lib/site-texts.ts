import { db } from "@/db";
import { siteTexts } from "@/db/schema";
import { CUSTOM_PLATFORM_PRICE, OFFER_TITLE } from "@/lib/offer-data";
import { processSteps, services, type Service } from "@/lib/services-data";
import { aboutApproach, FAQ_TEXT, guaranteeNotPromised, guaranteePromises } from "@/lib/about-data";

/**
 * Texts of the home page sections that the owner edits in /admin/texts.
 *
 * Only text: layout, order and prices live elsewhere (prices in /admin/products).
 * A key without a row in site_texts shows its default below.
 */
export interface TextField {
  key: string;
  label: string;
  default: string;
  max: number;
  /** A paragraph: shown as a textarea in the admin. */
  long?: boolean;
}

export interface TextSection {
  id: string;
  title: string;
  fields: TextField[];
}

const step = (i: number): TextField[] => [
  { key: `process.step${i + 1}.title`, label: `Шаг ${i + 1}: заголовок`, default: processSteps[i]?.title ?? "", max: 80 },
  { key: `process.step${i + 1}.desc`, label: `Шаг ${i + 1}: текст`, default: processSteps[i]?.desc ?? "", max: 300, long: true },
];

export const TEXT_SECTIONS: TextSection[] = [
  {
    id: "hero",
    title: "Первый экран",
    fields: [
      // Owner, 2026-12-15: big black title and one grey line under it, no buttons.
      { key: "hero.title", label: "Заголовок", default: OFFER_TITLE, max: 120 },
      { key: "hero.lead", label: "Серая строка под заголовком", default: "Доверьте репутацию нам, а сами занимайтесь своим делом.", max: 300, long: true },
    ],
  },
  {
    id: "services",
    title: "Наши услуги и площадки",
    fields: [
      { key: "services.label", label: "Метка над заголовком", default: "Услуги", max: 40 },
      { key: "services.title", label: "Заголовок", default: "Наши услуги", max: 120 },
      {
        key: "services.lead",
        label: "Текст под заголовком",
        default: "Отвечаем на отзывы, ведём карточки на картах и помогаем собирать отзывы настоящих гостей.",
        max: 400,
        long: true,
      },
      {
        key: "services.answers.title",
        label: "Карточка «Ответы на отзывы»: название",
        default: "Ответы на отзывы",
        max: 80,
      },
      {
        key: "services.answers.desc",
        label: "Карточка «Ответы на отзывы»: текст",
        default: "Поштучно, на любой площадке из списка ниже. Цена за ответ.",
        max: 200,
        long: true,
      },
      {
        key: "services.platforms.title",
        label: "Заголовок над списком площадок",
        default: "Ответы на отзывы по площадкам",
        max: 120,
      },
      { key: "services.search", label: "Подсказка в поиске", default: "Найти: 2ГИС, Авито, Озон…", max: 60 },
      {
        key: "services.custom.hint",
        label: "«Своя площадка»: текст",
        default: "Нет в списке? Спросите, сможем ли",
        max: 80,
      },
      { key: "services.custom.price", label: "«Своя площадка»: цена", default: CUSTOM_PLATFORM_PRICE, max: 40 },
    ],
  },
  {
    id: "process",
    title: "Как мы это делаем",
    fields: [
      { key: "process.label", label: "Метка над заголовком", default: "Как мы работаем", max: 40 },
      { key: "process.title", label: "Заголовок", default: "Как мы это делаем", max: 120 },
      {
        key: "process.lead",
        label: "Текст под заголовком",
        default: "Работаем только с отзывами настоящих гостей: не пишем и не покупаем отзывы.",
        max: 400,
        long: true,
      },
      ...step(0),
      ...step(1),
      ...step(2),
      ...step(3),
    ],
  },
  {
    // Owner, 2026-12-16: a short block for people who were looking for fake reviews. It argues against them.
    id: "honest",
    title: "Блок «Хотели накрутить отзывы?»",
    fields: [
      { key: "honest.title", label: "Заголовок", default: "Хотели накрутить отзывы? Вот что сработает надёжнее", max: 120 },
      {
        key: "honest.items",
        label: "Пункты: каждый с новой строки",
        default: [
          "Накрученные отзывы площадки удаляют или не учитывают в рейтинге, и деньги уходят впустую.",
          "Ответ на каждый отзыв, особенно на негатив, показывает будущим гостям, что вы разбираетесь в проблеме.",
          "Отзывы настоящих гостей через QR остаются на карточке и поднимают рейтинг надолго.",
        ].join("\n"),
        max: 1000,
        long: true,
      },
      { key: "honest.cta", label: "Кнопка", default: "Разобрать мою карточку", max: 40 },
    ],
  },
  {
    id: "packages",
    title: "Пакеты",
    fields: [
      { key: "packages.label", label: "Метка над заголовком", default: "Пакеты", max: 40 },
      { key: "packages.title", label: "Заголовок", default: "Если нужно всё сразу", max: 120 },
      {
        key: "packages.lead",
        label: "Текст под заголовком",
        default: "Цену пакета называем после разбора карточки: она зависит от числа точек и потока отзывов.",
        max: 400,
        long: true,
      },
    ],
  },
  {
    id: "request",
    title: "Заявка и контакты",
    fields: [
      { key: "request.title", label: "Заголовок", default: "Оставить заявку", max: 120 },
      {
        key: "request.lead",
        label: "Текст под заголовком",
        default: "Пришлите ссылку на карточку заведения: посмотрим отзывы без ответа и предложим подходящий пакет.",
        max: 400,
        long: true,
      },
      { key: "request.panel", label: "Крупный текст над контактами", default: "Удобнее написать сразу? Мы на связи.", max: 120 },
      {
        key: "request.panelNote",
        label: "Текст под ним",
        default: "Напишите на почту или в Telegram: посмотрим ваши отзывы и подскажем, с чего начать.",
        max: 200,
      },
    ],
  },
];

/**
 * Service pages (/services/...): text and price. The name stays in code, because the
 * menu and footer show it too and would otherwise disagree with the page.
 */
const serviceSections: TextSection[] = services.map((s) => ({
  id: `service-${s.slug}`,
  title: `Услуга «${s.title}»`,
  fields: [
    { key: `service.${s.slug}.price`, label: "Цена", default: s.price, max: 60 },
    { key: `service.${s.slug}.short`, label: "Коротко: в карточке на главной и в ценах", default: s.short, max: 200, long: true },
    { key: `service.${s.slug}.intro`, label: "Текст вверху страницы услуги", default: s.intro, max: 600, long: true },
    {
      key: `service.${s.slug}.includes`,
      label: "Что входит: каждый пункт с новой строки",
      default: s.includes.join("\n"),
      max: 1500,
      long: true,
    },
    {
      key: `service.${s.slug}.forWho`,
      label: "Кому подойдёт: каждый пункт с новой строки",
      default: s.forWho.join("\n"),
      max: 1000,
      long: true,
    },
    { key: `service.${s.slug}.note`, label: "Примечание внизу", default: s.note ?? "", max: 400, long: true },
  ],
}));

TEXT_SECTIONS.push(...serviceSections);

/** The "О нас" page (about, guarantees, FAQ) and the "Контакты" page. */
TEXT_SECTIONS.push(
  {
    id: "about",
    title: "О нас",
    fields: [
      { key: "about.title", label: "Заголовок страницы", default: "ratify — репутация на картах", max: 120 },
      {
        key: "about.lead",
        label: "Текст под заголовком",
        default:
          "Ведём карточки бизнеса в Яндекс Картах, 2ГИС и Google: отвечаем на отзывы, помогаем собирать отзывы настоящих клиентов и следим, чтобы карточка была в порядке.",
        max: 600,
        long: true,
      },
      ...aboutApproach.flatMap((a, i): TextField[] => [
        { key: `about.approach${i + 1}.title`, label: `Как работаем ${i + 1}: заголовок`, default: a.title, max: 80 },
        { key: `about.approach${i + 1}.text`, label: `Как работаем ${i + 1}: текст`, default: a.text, max: 300, long: true },
      ]),
    ],
  },
  {
    id: "guarantees",
    title: "Гарантии",
    fields: [
      { key: "guarantees.title", label: "Заголовок", default: "Что мы обещаем и чего нет", max: 120 },
      {
        key: "guarantees.lead",
        label: "Текст под заголовком",
        default:
          "Рейтинг зависит от ваших гостей и от того, как работает заведение. Мы гарантируем то, что зависит от нас: ответы на отзывы, честные методы и понятные отчёты.",
        max: 600,
        long: true,
      },
      ...guaranteePromises.flatMap((p, i): TextField[] => [
        { key: `guarantees.promise${i + 1}.title`, label: `Обещание ${i + 1}: заголовок`, default: p.title, max: 80 },
        { key: `guarantees.promise${i + 1}.text`, label: `Обещание ${i + 1}: текст`, default: p.text, max: 300, long: true },
      ]),
      {
        key: "guarantees.not",
        label: "Чего не обещаем: каждый пункт с новой строки",
        default: guaranteeNotPromised.join("\n"),
        max: 1000,
        long: true,
      },
      {
        key: "guarantees.note",
        label: "Текст под списком",
        default: "Если вам обещают убрать все плохие отзывы или гарантированный топ, стоит насторожиться.",
        max: 400,
        long: true,
      },
    ],
  },
  {
    id: "faq",
    title: "Частые вопросы",
    fields: [
      {
        key: "faq.items",
        label: "Вопросы: вопрос на первой строке, ответ под ним, между вопросами пустая строка",
        default: FAQ_TEXT,
        max: 8000,
        long: true,
      },
    ],
  },
  {
    id: "contacts",
    title: "Страница «Контакты»",
    fields: [
      { key: "contacts.title", label: "Заголовок", default: "Свяжитесь с нами", max: 120 },
      {
        key: "contacts.lead",
        label: "Текст под заголовком",
        default: "Выберите удобный способ: Telegram, WhatsApp или почта.",
        max: 400,
        long: true,
      },
    ],
  },
);

/**
 * Search titles and descriptions, edited in /admin/texts. The layout adds " | ratify" to every title except the home page.
 * Keywords: one comma-separated line for the whole site.
 */
export const SEO_PAGES: { id: string; name: string; title: string; description: string }[] = [
  {
    id: "home",
    name: "Главная",
    title: "Поднять рейтинг | ratify",
    description:
      "Поднимаем рейтинг на картах: отвечаем на отзывы в Яндекс Картах, 2ГИС, Google, на Авито и маркетплейсах и собираем отзывы настоящих гостей.",
  },
  {
    id: "prices",
    name: "Цены",
    title: "Цены",
    description:
      "Цена ответа на отзыв в Яндекс Картах, 2ГИС, Google, на Отзовике, ПроДокторов, Авито, Ozon, Wildberries, hh.ru и других площадках. Пакеты «Репутация на картах».",
  },
  ...services.map((s) => ({ id: `service-${s.slug}`, name: s.title, title: s.seoTitle, description: s.seoDescription })),
  {
    id: "about",
    name: "О нас",
    title: "О нас",
    description:
      "Как ratify работает с отзывами на картах и площадках: отвечаем на настоящие отзывы, не пишем и не покупаем их. Гарантии и ответы на частые вопросы.",
  },
  {
    id: "contacts",
    name: "Контакты",
    title: "Контакты",
    description:
      "Напишите ratify в Telegram, WhatsApp или на почту и пришлите ссылку на карточку: посмотрим отзывы без ответа и предложим, с чего начать.",
  },
];

export const SEO_KEYWORDS_DEFAULT =
  "ответы на отзывы, работа с отзывами, управление репутацией, репутация на картах, ответы на отзывы яндекс карты, ответы на отзывы 2гис, работа с негативными отзывами, ведение карточки яндекс карты, поднять рейтинг на картах, повысить рейтинг яндекс карты";

TEXT_SECTIONS.push({
  id: "seo",
  title: "Поиск: заголовки и описания страниц",
  fields: [
    ...SEO_PAGES.flatMap((p): TextField[] => [
      { key: `seo.${p.id}.title`, label: `${p.name}: заголовок во вкладке и в поиске`, default: p.title, max: 120 },
      { key: `seo.${p.id}.description`, label: `${p.name}: описание в поиске`, default: p.description, max: 300, long: true },
    ]),
    {
      key: "seo.keywords",
      label: "Слова для поиска, через запятую (для всего сайта)",
      default: SEO_KEYWORDS_DEFAULT,
      max: 1000,
      long: true,
    },
  ],
});

export function lines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

/** A service with the owner's texts and price from /admin/texts. */
export function withTexts(s: Service, t: SiteTexts): Service {
  const k = (field: string) => t[`service.${s.slug}.${field}`];
  return {
    ...s,
    price: k("price") ?? s.price,
    short: k("short") ?? s.short,
    intro: k("intro") ?? s.intro,
    includes: k("includes") !== undefined ? lines(k("includes")) : s.includes,
    forWho: k("forWho") !== undefined ? lines(k("forWho")) : s.forWho,
    note: k("note") || undefined,
  };
}

export const TEXT_FIELDS: Map<string, TextField> = new Map(
  TEXT_SECTIONS.flatMap((s) => s.fields).map((f) => [f.key, f]),
);

export type SiteTexts = Record<string, string>;

export function defaultTexts(): SiteTexts {
  return Object.fromEntries([...TEXT_FIELDS.values()].map((f) => [f.key, f.default]));
}

/**
 * Texts for the public site: the owner's edits over the defaults.
 * No database, or a failed query: the defaults, so a text never breaks the page.
 */
export async function getSiteTexts(): Promise<SiteTexts> {
  const texts = defaultTexts();
  if (!process.env.DATABASE_URL) return texts;

  try {
    const rows = await db.select({ key: siteTexts.key, value: siteTexts.value }).from(siteTexts);
    for (const row of rows) {
      if (TEXT_FIELDS.has(row.key) && row.value.trim()) texts[row.key] = row.value;
    }
  } catch (error) {
    console.error("site_texts query failed, showing default texts:", error);
  }
  return texts;
}
