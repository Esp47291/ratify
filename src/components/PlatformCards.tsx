"use client";

import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import SelectPackageLink from "@/components/SelectPackageLink";
import {
  CUSTOM_PLATFORM_PRICE,
  CUSTOM_PLATFORM_SLUG,
  CUSTOM_PLATFORM_TITLE,
  PLATFORM_PRICE_PENDING,
  type OfferPlatform,
} from "@/lib/offer-data";

/** "Яндекс Карты" and "яндекс карты", "ё" and "е" match the same way. */
function normalize(value: string): string {
  return value.toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ").trim();
}

/**
 * People type platform names the way they say them: "гугл", "вб", "озон".
 * If the left part is in a platform's name, the right part finds it too.
 * Works for platforms added in /admin as well, as long as the name contains the left part.
 */
const SEARCH_ALIASES: [string, string][] = [
  ["google", "гугл гугол"],
  ["яндекс", "yandex"],
  ["2гис", "2gis дубльгис дубль гис"],
  ["ozon", "озон"],
  ["wildberries", "вайлдберриз валдберис вб wb"],
  ["zoon", "зун"],
  ["irecommend", "айрекоменд ирекоменд"],
  ["отзовик", "otzovik"],
  ["авито", "avito"],
  ["hh.ru", "hh хх хедхантер headhunter"],
  ["banki.ru", "банки"],
  ["dreamjob", "дримджоб"],
  ["продокторов", "prodoctorov"],
];

function searchText(p: { title: string; desc: string }): string {
  const base = normalize(`${p.title} ${p.desc}`);
  const extra = SEARCH_ALIASES.filter(([key]) => base.includes(key)).map(([, alias]) => alias);
  return [base, ...extra].join(" ");
}

const rowClass =
  "group flex h-full items-center gap-4 rounded-xl border px-4 py-3 transition-colors hover:border-[var(--ink)]";

/**
 * Per-platform prices as a compact list with a search field.
 * Platforms with a price come first; the last row is always "Своя площадка".
 * The data-* attributes let the static preview filter the list without React.
 */
interface PlatformCardsProps {
  platforms: OfferPlatform[];
  /** Texts from /admin/texts; the defaults below match the admin's defaults. */
  searchPlaceholder?: string;
  customHint?: string;
  customPrice?: string;
}

export default function PlatformCards({
  platforms,
  searchPlaceholder = "Найти: 2ГИС, Авито, Озон…",
  customHint = "Нет в списке? Спросите, сможем ли",
  customPrice = CUSTOM_PLATFORM_PRICE,
}: PlatformCardsProps) {
  const [query, setQuery] = useState("");
  const q = normalize(query);
  const typed = query.trim();

  // Stable sort: priced platforms first, the admin's order otherwise.
  const ordered = [...platforms].sort(
    (a, b) => Number(a.price === PLATFORM_PRICE_PENDING) - Number(b.price === PLATFORM_PRICE_PENDING),
  );
  const shown = q ? ordered.filter((p) => searchText(p).includes(q)) : ordered;

  return (
    <div data-platforms="">
      <div className="flex justify-end">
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
            placeholder={searchPlaceholder}
            className="input-field pl-9"
            data-platform-search=""
          />
        </label>
      </div>

      <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {shown.map((x) => {
          const pending = x.price === PLATFORM_PRICE_PENDING;
          return (
            <li key={x.slug} data-platform={searchText(x)}>
              <SelectPackageLink slug={x.slug} className={`${rowClass} border-[var(--border)] bg-white`}>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium leading-snug text-[var(--ink)]">{x.title}</span>
                  {x.desc && <span className="block text-sm text-[var(--ink-subtle)]">{x.desc}</span>}
                </span>
                <span
                  className={`shrink-0 whitespace-nowrap text-right ${
                    pending ? "text-sm text-[var(--ink-subtle)]" : "font-medium text-[var(--ink)]"
                  }`}
                >
                  {x.price}
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[var(--ink-subtle)] transition-colors group-hover:text-[var(--ink)]"
                  aria-hidden="true"
                />
                <span className="sr-only">: оставить заявку</span>
              </SelectPackageLink>
            </li>
          );
        })}
        <li data-platform-custom="">
          <SelectPackageLink
            slug={CUSTOM_PLATFORM_SLUG}
            platform={typed || undefined}
            className={`${rowClass} border-dashed border-[var(--border-strong)]`}
          >
            <span className="min-w-0 flex-1">
              <span className="block font-medium leading-snug text-[var(--ink)]">{CUSTOM_PLATFORM_TITLE}</span>
              <span className="block truncate text-sm text-[var(--ink-subtle)]" data-platform-custom-name=""
                data-empty={customHint}
              >
                {typed ? `«${typed}»: узнать, сможем ли` : customHint}
              </span>
            </span>
            <span className="shrink-0 whitespace-nowrap text-right text-sm text-[var(--ink-subtle)]">
              {customPrice}
            </span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[var(--ink-subtle)] transition-colors group-hover:text-[var(--ink)]"
              aria-hidden="true"
            />
          </SelectPackageLink>
        </li>
      </ul>
    </div>
  );
}
