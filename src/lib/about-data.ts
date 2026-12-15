import { faqs } from "@/lib/services-data";

/**
 * Default texts of the "О нас" page: about, guarantees, FAQ and contacts.
 * The owner can change each of them in /admin/texts.
 */
export const aboutApproach = [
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

export const guaranteePromises = [
  {
    title: "Отчёт каждую неделю",
    text: "Показываем, сколько пришло отзывов, на какие мы ответили и на что чаще всего жалуются гости.",
  },
  {
    title: "Договор и понятные условия",
    text: "Работаем по договору: состав услуг, сроки и порядок оплаты фиксируются до начала работ.",
  },
  {
    title: "Честные методы",
    text: "Не пишем и не покупаем отзывы, не создаём аккаунты и не даём бонусов за отзыв: за это площадки наказывают.",
  },
  {
    title: "Конфиденциальность",
    text: "Доступы к вашим карточкам используем только для работы и не передаём третьим лицам.",
  },
];

export const guaranteeNotPromised = [
  "Рейтинг 5,0 или конкретную оценку к конкретной дате",
  "Удаление честных отзывов: на них мы отвечаем, а не прячем их",
  "Первое место в выдаче на картах",
];

/** FAQ as one text: a question on the first line, the answer below, an empty line between questions. */
export const FAQ_TEXT = faqs.map((f) => `${f.q}\n${f.a}`).join("\n\n");

export function parseFaq(text: string): { q: string; a: string }[] {
  return text
    .split(/\n\s*\n/)
    .map((block) => block.split("\n").map((line) => line.trim()).filter(Boolean))
    .filter((lines) => lines.length >= 2)
    .map(([q, ...rest]) => ({ q, a: rest.join(" ") }));
}
