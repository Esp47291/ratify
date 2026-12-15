"use client";

import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import SelectPackageLink from "@/components/SelectPackageLink";
import {
  CUSTOM_PLATFORM_PRICE,
  CUSTOM_PLATFORM_SLUG,
  CUSTOM_PLATFORM_TITLE,
  type OfferPlatform,
} from "@/lib/offer-data";

/** "Яндекс Карты" and "яндекс карты", "ё" and "е" match the same way. */
function normalize(value: string): string {
  return value.toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ").trim();
}

/**
 * Small per-platform price cards with a search field.
 * The data-* attributes let the static preview filter the cards without React.
 */
export default function PlatformCards({ platforms }: { platforms: OfferPlatform[] }) {
  const [query, setQuery] = useState("");
  const q = normalize(query);
  const shown = q
    ? platforms.filter((p) => normalize(`${p.title} ${p.desc}`).includes(q))
    : platforms;

  return (
    <div className="mt-10" data-platforms="">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="text-lg font-medium text-[var(--ink)]">Отдельно по площадкам</h3>
        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Найти площадку</span>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-subtle)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Найти площадку: 2ГИС, Авито…"
            className="input-field pl-9"
            data-platform-search=""
          />
        </label>
      </div>

      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((x) => (
          <li
            key={x.slug}
            className="card-bg flex flex-col p-5"
            data-platform={normalize(`${x.title} ${x.desc}`)}
          >
            <span className="font-medium leading-snug text-[var(--ink)]">{x.title}</span>
            {x.desc && <span className="mt-1 text-sm text-[var(--ink-subtle)]">{x.desc}</span>}
            <span className="mt-4 whitespace-nowrap text-[1.375rem] font-medium leading-none tracking-[-0.02em] text-[var(--ink)]">
              {x.price}
            </span>
            <SelectPackageLink
              slug={x.slug}
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-[var(--ink-muted)] hover:text-[var(--ink)]"
            >
              Оставить заявку
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </SelectPackageLink>
          </li>
        ))}
        <li
          className="flex flex-col rounded-[var(--round-lg)] border border-dashed border-[var(--border-strong)] p-5"
          data-platform-custom=""
        >
          <span className="font-medium leading-snug text-[var(--ink)]">{CUSTOM_PLATFORM_TITLE}</span>
          <span className="mt-1 text-sm text-[var(--ink-subtle)]" data-platform-custom-name="">
            {query.trim() ? `«${query.trim()}»` : "Нет в списке? Укажите в заявке"}
          </span>
          <span className="mt-4 whitespace-nowrap text-[1.375rem] font-medium leading-none tracking-[-0.02em] text-[var(--ink)]">
            {CUSTOM_PLATFORM_PRICE}
          </span>
          <SelectPackageLink
            slug={CUSTOM_PLATFORM_SLUG}
            platform={query.trim() || undefined}
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            Узнать, сможем ли
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </SelectPackageLink>
        </li>
      </ul>

      {q && shown.length === 0 && (
        <p className="mt-3 text-sm text-[var(--ink-muted)]">
          Такой площадки нет в списке. Оставьте заявку на свою площадку, и мы ответим, сможем ли с ней работать.
        </p>
      )}
    </div>
  );
}
