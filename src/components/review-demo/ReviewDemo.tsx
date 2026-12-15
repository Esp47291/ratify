"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, MapPin, Star } from "lucide-react";
import { runReviewDemo } from "./runReviewDemo";

/**
 * Hero demo: a map card where an unanswered review gets a reply typed out, one review after another.
 * Example data only: the venue and reviews are made up, and the card says so.
 * Ratings stay as they are: a reply does not change a rating, and we don't pretend it does.
 */
const examples = [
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

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`Оценка ${value} из 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`h-3.5 w-3.5 ${n <= value ? "fill-[#F5B301] text-[#F5B301]" : "fill-zinc-200 text-zinc-200"}`}
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

export default function ReviewDemo() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return runReviewDemo(ref.current);
  }, []);

  return (
    <div
      ref={ref}
      data-review-demo
      className="review-demo mx-auto w-full max-w-[460px] rounded-[24px] border border-white/80 bg-white/85 p-4 text-left shadow-[0_30px_80px_-30px_rgba(10,10,11,0.35)] backdrop-blur-md sm:p-5"
    >
      {/* Venue */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-muted)] text-[var(--ink)]">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-medium text-[var(--ink)]">Ваше заведение</p>
            <p className="text-xs text-[var(--ink-muted)]">Карточка на картах</p>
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
          <span className="demo-status-done">Все отзывы с ответом</span>
        </p>
      </div>

      {/* Reviews */}
      <div className="mt-4">
        {examples.map((ex, i) => (
          <div key={ex.platform} data-demo-slide={i} data-state="done" hidden={i !== 0} className="demo-slide">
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

            <div className="demo-thinking mt-2 ml-6 items-center gap-1.5 rounded-2xl border border-[var(--border)] bg-white px-3.5 py-3 text-xs text-[var(--ink-muted)]">
              <span className="demo-dot" />
              <span className="demo-dot" />
              <span className="demo-dot" />
              <span className="ml-1">пишем ответ</span>
            </div>

            <div className="demo-bubble mt-2 ml-6 rounded-2xl border border-[var(--border)] bg-white p-3.5">
              <p className="mb-1 text-xs font-medium text-[var(--ink)]">Ответ владельца</p>
              <p className="min-h-[3.75rem] text-sm leading-snug text-[var(--ink)]">
                <span data-demo-reply>{ex.reply}</span>
                <span className="demo-caret" aria-hidden="true" />
              </p>
              <p className="demo-done mt-1.5 text-xs text-[var(--ink-subtle)]">{ex.answeredIn}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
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
      <p className="mt-2 text-[11px] text-[var(--ink-subtle)]">Пример: заведение и отзывы вымышленные.</p>
    </div>
  );
}
