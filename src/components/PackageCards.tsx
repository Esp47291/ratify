import { ArrowRight } from "lucide-react";
import SelectPackageLink from "@/components/SelectPackageLink";
import type { Catalog } from "@/lib/products";

/**
 * Small package cards (owner, 2026-12-15: "сделай их миниатюрными"):
 * name, price and one line; what's included folds out under "Что входит".
 * The extras line sits under the cards. Each card preselects its package in the request form.
 */
export default function PackageCards({ packages, extras }: Pick<Catalog, "packages" | "extras">) {
  return (
    <div>
      <ul className={`grid gap-3 ${packages.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : packages.length === 2 ? "sm:grid-cols-2" : "max-w-md"}`}>
        {packages.map((p) => {
          const dark = p.featured;
          const muted = dark ? "text-[var(--night-muted)]" : "text-[var(--ink-muted)]";
          return (
            <li
              key={p.slug}
              className={`lift flex flex-col rounded-xl border p-5 ${
                dark
                  ? "border-[var(--night-line)] bg-[var(--night)] text-[var(--night-ink)]"
                  : "border-[var(--border)] bg-white text-[var(--ink)]"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-medium leading-snug">{p.title}</h3>
                {dark && <span className={`mono shrink-0 text-xs ${muted}`}>основной</span>}
              </div>
              <p className="mt-3 text-[1.375rem] font-medium leading-none tracking-[-0.02em]">{p.price}</p>
              {p.desc && <p className={`mt-3 text-sm leading-snug ${muted}`}>{p.desc}</p>}
              {p.includes.length > 0 && (
                <details className="group mt-3 text-sm">
                  <summary className={`cursor-pointer list-none ${muted} hover:underline`}>
                    Что входит ({p.includes.length})
                  </summary>
                  <ul className="mt-2 space-y-1.5">
                    {p.includes.map((item) => (
                      <li key={item} className="flex gap-2 leading-snug">
                        <span aria-hidden="true" className={muted}>·</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              )}
              <SelectPackageLink
                slug={p.slug}
                className={`mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium ${dark ? "text-[var(--night-ink)]" : "text-[var(--ink)]"} hover:underline`}
              >
                Оставить заявку
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </SelectPackageLink>
            </li>
          );
        })}
      </ul>

      {extras.length > 0 && (
        <ul className="mt-4 divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-white">
          {extras.map((x) => (
            <li key={x.title} className="flex flex-col gap-1 px-5 py-3 text-sm sm:flex-row sm:items-baseline sm:gap-6">
              <span className="shrink-0 font-medium text-[var(--ink)] sm:w-56">{x.title}</span>
              <span className="flex-1 text-[var(--ink-muted)]">{x.desc}</span>
              <span className="shrink-0 text-[var(--ink)]">{x.price}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
