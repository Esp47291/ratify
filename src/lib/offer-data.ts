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
    title: "Отчёт раз в неделю",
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
    includes: ["Ответы на все новые отзывы на двух площадках", "Отчёт раз в неделю"],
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
      "Отчёт раз в неделю",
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

/** Shown until the owner sets a price for a platform in /admin/products. */
export const PLATFORM_PRICE_PENDING = "По запросу";

/**
 * Small per-platform cards next to the packages, with a search on the page.
 * The only price from the owner (2026-12-15) is "Ответы на Яндекс Картах" 480 ₽ for
 * one answer; the rest show PLATFORM_PRICE_PENDING until the owner sets them in
 * /admin/products. Platform list: the most visible review and rating platforms in
 * Russia (workspace.ru visibility index, Aug–Nov 2026), plus maps and marketplaces.
 */
export const offerPlatforms: OfferPlatform[] = [
  { slug: "yandex-answers", title: "Ответы на Яндекс Картах", desc: "Карты", price: "480 ₽ за ответ" },
  { slug: "2gis-answers", title: "Ответы в 2ГИС", desc: "Карты", price: PLATFORM_PRICE_PENDING },
  { slug: "google-maps-answers", title: "Ответы на Google Картах", desc: "Карты", price: PLATFORM_PRICE_PENDING },
  { slug: "otzovik-answers", title: "Ответы на Отзовике", desc: "Отзовик", price: PLATFORM_PRICE_PENDING },
  { slug: "irecommend-answers", title: "Ответы на IRecommend", desc: "Отзовик", price: PLATFORM_PRICE_PENDING },
  { slug: "zoon-answers", title: "Ответы на Zoon", desc: "Отзовик", price: PLATFORM_PRICE_PENDING },
  { slug: "prodoctorov-answers", title: "Ответы на ПроДокторов", desc: "Клиники", price: PLATFORM_PRICE_PENDING },
  { slug: "avito-answers", title: "Ответы на Авито", desc: "Объявления", price: PLATFORM_PRICE_PENDING },
  { slug: "yandex-market-answers", title: "Ответы на Яндекс Маркете", desc: "Маркетплейс", price: PLATFORM_PRICE_PENDING },
  { slug: "ozon-answers", title: "Ответы на Ozon", desc: "Маркетплейс", price: PLATFORM_PRICE_PENDING },
  { slug: "wildberries-answers", title: "Ответы на Wildberries", desc: "Маркетплейс", price: PLATFORM_PRICE_PENDING },
  { slug: "banki-answers", title: "Ответы на Banki.ru", desc: "Финансы", price: PLATFORM_PRICE_PENDING },
  { slug: "dreamjob-answers", title: "Ответы на DreamJob", desc: "Работодатели", price: PLATFORM_PRICE_PENDING },
  { slug: "hh-answers", title: "Ответы на hh.ru", desc: "Работодатели", price: PLATFORM_PRICE_PENDING },
];

/**
 * "Своя площадка": a platform that is not in the list. The visitor names it,
 * the price is "По уточнению" and the owner answers whether it can be done.
 */
export const CUSTOM_PLATFORM_SLUG = "custom-platform";
export const CUSTOM_PLATFORM_TITLE = "Своя площадка";
export const CUSTOM_PLATFORM_PRICE = "По уточнению";

/** Detail of SELECT_PACKAGE_EVENT: the package slug and, for "Своя площадка", its name. */
export interface SelectPackageDetail {
  slug: string;
  platform?: string;
}

/** Value used in the request form when the visitor has not picked a package. */
export const PACKAGE_UNSURE = "Пока не знаю, нужен разбор карточки";

/** Event the package buttons fire so the request form can preselect a package. */
export const SELECT_PACKAGE_EVENT = "ratify:select-package";
