"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, MapPin, ShoppingBag, Stethoscope, Star, type LucideIcon } from "lucide-react";
import { runReviewDemo } from "./runReviewDemo";

/**
 * Hero demo: three cards where unanswered reviews get a reply typed out, one review after another.
 * The big card in the middle has controls; the two side cards (desktop only) play on their own,
 * a little later than the middle one. Example data only: venues and reviews are made up, and every
 * card says so. Ratings stay as they are: a reply does not change a rating.
 *
 * Layout never jumps: all reviews of a card sit in one grid cell, and each reply has its full text
 * laid out invisibly underneath, so the card is as tall as its longest review from the start.
 */
type Example = {
  platform: string;
  author: string;
  stars: number;
  when: string;
  text: string;
  reply: string;
  answeredIn: string;
};

const restaurant: Example[] = [
  {
    platform: "Яндекс Карты",
    author: "Ирина",
    stars: 2,
    when: "2 часа назад",
    text: "Ждали заказ 40 минут, суп принесли холодным.",
    reply:
      "Ирина, здравствуйте! Спасибо, что написали. Долгое ожидание и холодный суп портят вечер, нам очень жаль. Мы разобрали этот случай с кухней и поменяли порядок выдачи горячего. Будем рады видеть вас снова.",
    answeredIn: "ответили через 12 минут",
  },
  {
    platform: "2ГИС",
    author: "Алексей",
    stars: 3,
    when: "вчера",
    text: "Вкусно, но вечером очень шумно, сложно разговаривать.",
    reply:
      "Алексей, спасибо за честную оценку! Вечером в зале и правда шумно. Для спокойного ужина советуем столики у окна, а заранее их можно забронировать по телефону.",
    answeredIn: "ответили через 20 минут",
  },
  {
    platform: "Google Карты",
    author: "Мария",
    stars: 5,
    when: "3 дня назад",
    text: "Отличный персонал, обязательно вернёмся!",
    reply: "Мария, спасибо! Передадим команде, им будет очень приятно. Ждём вас снова.",
    answeredIn: "ответили через 8 минут",
  },
];

const clinic: Example[] = [
  {
    platform: "ПроДокторов",
    author: "Ольга",
    stars: 3,
    when: "сегодня",
    text: "Лечение хорошее, но на ресепшене долго оформляли.",
    reply:
      "Ольга, здравствуйте! Спасибо за отзыв и доверие к доктору. Анкету теперь можно заполнить заранее, чтобы в клинике не ждать.",
    answeredIn: "ответили через 15 минут",
  },
  {
    platform: "Zoon",
    author: "Дмитрий",
    stars: 5,
    when: "вчера",
    text: "Не больно, всё объяснили. Спасибо доктору!",
    reply: "Дмитрий, спасибо! Обязательно передадим ваши слова доктору.",
    answeredIn: "ответили через 10 минут",
  },
];

const shop: Example[] = [
  {
    platform: "Ozon",
    author: "Светлана",
    stars: 2,
    when: "час назад",
    text: "Пришёл не тот размер, пришлось оформлять возврат.",
    reply:
      "Светлана, здравствуйте! Простите за неудобство, ошибка была при сборке заказа. Напишите нам в чат продавца, поможем с обменом.",
    answeredIn: "ответили через 18 минут",
  },
  {
    platform: "Wildberries",
    author: "Павел",
    stars: 4,
    when: "2 дня назад",
    text: "Качество хорошее, но упаковка пришла помятой.",
    reply: "Павел, спасибо за отзыв! Мы уже заменили упаковку на более плотную.",
    answeredIn: "ответили через 25 минут",
  },
];

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`Оценка ${value} из 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-3.5 w-3.5 ${n <= value ? "fill-[var(--ink)] text-[var(--ink)]" : "fill-zinc-300 text-zinc-300"}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

function ReviewCard({
  venue,
  noun,
  venueNote,
  icon: Icon,
  examples,
  delay = 0,
  controls = false,
  className = "",
}: {
  venue: string;
  /** For the footnote: "Пример: {noun} и отзывы вымышленные." */
  noun: string;
  venueNote: string;
  icon: LucideIcon;
  examples: Example[];
  delay?: number;
  controls?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return runReviewDemo(ref.current);
  }, []);

  return (
    <div
      ref={ref}
      data-review-demo
      data-demo-delay={delay}
      className={`review-demo rounded-[24px] border border-[var(--border-strong)] bg-white/85 p-4 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_30px_80px_-30px_rgba(255,255,255,0.18)] backdrop-blur-md sm:p-5 ${className}`}
    >
      {/* Venue */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--ink)]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-medium text-[var(--ink)]">{venue}</p>
            <p className="truncate text-xs text-[var(--ink-muted)]">{venueNote}</p>
          </div>
        </div>
        <p
          data-demo-status
          data-all="true"
          className="demo-status shrink-0 rounded-full px-3 py-1 text-xs font-medium"
          aria-live="polite"
        >
          <span className="demo-status-open">
            Без ответа: <span data-demo-left>0</span>
          </span>
          <span className="demo-status-done">Все с ответом</span>
        </p>
      </div>

      {/* Reviews: all in one grid cell, so the card keeps the height of the longest one */}
      <div className="demo-slides mt-4">
        {examples.map((ex, i) => (
          <div
            key={ex.platform}
            data-demo-slide={i}
            data-state="done"
            data-active={i === 0 ? "true" : "false"}
            aria-hidden={i === 0 ? undefined : true}
            className="demo-slide"
          >
            <p className="mb-2 text-xs text-[var(--ink-subtle)]">{ex.platform}</p>
            <div className="rounded-2xl bg-[var(--surface-muted)] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-medium text-[var(--ink)]">
                    {ex.author[0]}
                  </span>
                  <span className="text-sm font-medium text-[var(--ink)]">{ex.author}</span>
                </span>
                <Stars value={ex.stars} />
              </div>
              <p className="mt-2 text-sm leading-snug text-[var(--ink)]">{ex.text}</p>
              <p className="mt-1 text-xs text-[var(--ink-subtle)]">{ex.when}</p>
            </div>

            {/* The reply box always takes its full height; "пишем ответ" sits on top of it */}
            <div className="relative mt-2 ml-6">
              <div className="demo-bubble rounded-2xl border border-[var(--border)] bg-white p-3.5">
                <p className="mb-1 text-xs font-medium text-[var(--ink)]">Ответ владельца</p>
                <p className="demo-reply text-sm leading-snug text-[var(--ink)]">
                  <span className="demo-reply-ghost" aria-hidden="true">
                    {ex.reply}
                  </span>
                  <span className="demo-reply-live">
                    <span data-demo-reply>{ex.reply}</span>
                    <span className="demo-caret" aria-hidden="true" />
                  </span>
                </p>
                <p className="demo-done mt-1.5 text-xs text-[var(--ink-subtle)]">{ex.answeredIn}</p>
              </div>
              <div className="demo-thinking absolute left-0 top-0 items-center gap-1.5 rounded-2xl border border-[var(--border)] bg-white px-3.5 py-3 text-xs text-[var(--ink-muted)]">
                <span className="demo-dot" />
                <span className="demo-dot" />
                <span className="demo-dot" />
                <span className="ml-1">пишем ответ</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {controls ? (
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            {examples.map((ex, i) => (
              <button
                key={ex.platform}
                type="button"
                data-demo-dot={i}
                aria-current={i === 0 ? "true" : "false"}
                aria-label={`Пример ${i + 1}: ${ex.platform}`}
                className="demo-pager h-2 rounded-full transition-all"
              />
            ))}
          </div>
          <button
            type="button"
            data-demo-next
            className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)]"
          >
            Следующий отзыв
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
      <p className="mt-2 text-[11px] text-[var(--ink-subtle)]">Пример: {noun} и отзывы вымышленные.</p>
    </div>
  );
}

export default function ReviewDemo() {
  return (
    <div className="demo-stage flex items-start justify-center">
      <div className="demo-side demo-side-left hidden w-[270px] shrink-0 lg:block xl:w-[300px]" aria-hidden="true">
        <ReviewCard venue="Ваша клиника" noun="клиника" venueNote="Профиль на сайтах о врачах" icon={Stethoscope} examples={clinic} delay={1800} />
      </div>
      <div className="relative z-10 w-full max-w-[460px] shrink-0">
        <ReviewCard venue="Ваше заведение" noun="заведение" venueNote="Карточка на картах" icon={MapPin} examples={restaurant} controls />
      </div>
      <div className="demo-side demo-side-right hidden w-[270px] shrink-0 lg:block xl:w-[300px]" aria-hidden="true">
        <ReviewCard venue="Ваш магазин" noun="магазин" venueNote="Карточка на маркетплейсе" icon={ShoppingBag} examples={shop} delay={3600} />
      </div>
    </div>
  );
}
