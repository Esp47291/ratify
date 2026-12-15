/**
 * Main offer of the agency: "Репутация на картах под ключ".
 * Single source for the home page, the prices page and the request form.
 *
 * Prices (confirmed by the owner 2026-12-10): "от 9 900 ₽/мес" for the turnkey package,
 * "Индивидуально" for every other package. New numbers only by the owner's word.
 *
 * Packages and extras below are the defaults. Once the owner saves products in
 * /admin/products, the site shows those instead (see `src/lib/products.ts`).
 */

export const OFFER_TITLE = "Репутация на картах под ключ";

export interface OfferFeature {
  title: string;
  desc: string;
}

export const offerFeatures: OfferFeature[] = [
  {
    title: "Ответы на все отзывы",
    desc: "Отвечаем на новые отзывы в Яндекс Картах и 2ГИС от имени заведения, в том числе на негатив.",
  },
  {
    title: "Отзывы настоящих гостей",
    desc: "QR-код в заведении: гость оценивает визит, а ссылку на вашу карточку видят все гости одинаково.",
  },
  {
    title: "Сигнал о негативе в Telegram",
    desc: "Низкая оценка гостя сразу приходит вам в Telegram, пока проблему можно решить.",
  },
  {
    title: "Отчёт раз в месяц",
    desc: "Сколько пришло отзывов, на какие мы ответили и на что чаще всего жалуются гости.",
  },
];

export interface OfferPackage {
  slug: string;
  title: string;
  desc: string;
  includes: string[];
  price: string;
  featured?: boolean;
}

export const offerPackages: OfferPackage[] = [
  {
    slug: "answers",
    title: "Ответы на отзывы",
    desc: "Для заведений, которым нужно просто не оставлять отзывы без ответа.",
    includes: ["Ответы на все новые отзывы на двух площадках", "Отчёт раз в месяц"],
    price: "Индивидуально",
  },
  {
    slug: "reputation",
    title: OFFER_TITLE,
    desc: "Всё, чтобы карточка на картах работала на заведение каждый день.",
    includes: [
      "Ответы на все новые отзывы",
      "QR-бот для отзывов настоящих гостей",
      "Сигнал о негативе в Telegram",
      "Отчёт раз в месяц",
    ],
    price: "от 9 900 ₽/мес",
    featured: true,
  },
  {
    slug: "network",
    title: "Сеть заведений",
    desc: "Для сетей с несколькими точками на картах.",
    includes: ["Всё из пакета «Под ключ» для каждой точки", "Один отчёт по всем точкам"],
    price: "Индивидуально",
  },
];

export interface OfferExtra {
  title: string;
  desc: string;
  price: string;
}

/** Smaller lines under the package cards. */
export const offerExtras: OfferExtra[] = [
  { title: "Агентствам", desc: "Ответы на отзывы ваших клиентов под вашим брендом", price: "Индивидуально" },
  { title: "Сайт или Telegram-бот", desc: "Для заведений, которые уже работают с нами по репутации", price: "Индивидуально" },
];

export interface OfferPlatform {
  slug: string;
  title: string;
  desc: string;
  price: string;
}

/**
 * Small per-platform cards next to the packages. Price given by the owner on
 * 2026-12-15: "Ответы на Яндекс Картах" 480 ₽ for one answer. The price stays free text
 * the owner edits in /admin/products.
 */
export const offerPlatforms: OfferPlatform[] = [
  { slug: "yandex-answers", title: "Ответы на Яндекс Картах", desc: "", price: "480 ₽ за ответ" },
];

/** Value used in the request form when the visitor has not picked a package. */
export const PACKAGE_UNSURE = "Пока не знаю, нужен разбор карточки";

/** Event the package buttons fire so the request form can preselect a package. */
export const SELECT_PACKAGE_EVENT = "ratify:select-package";
