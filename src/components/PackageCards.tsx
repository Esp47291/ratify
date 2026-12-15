import { ArrowRight, Check } from "lucide-react";
import SelectPackageLink from "@/components/SelectPackageLink";
import type { Catalog } from "@/lib/products";

/** Package cards with a button that preselects the package in the request form. */
export default function PackageCards({ packages, platforms, extras }: Catalog) {
  return (
    <div>
      <ul className={`grid gap-3 ${packages.length >= 3 ? "lg:grid-cols-3" : packages.length === 2 ? "md:grid-cols-2" : ""}`}>
        {packages.map((p) => {
          const dark = p.featured;
          return (
            <li
              key={p.slug}
              className={
                dark
                  ? "flex flex-col rounded-[var(--round-lg)] border border-[var(--night-line)] bg-[var(--night)] p-6 text-[var(--night-ink)] sm:p-8"
                  : "card-bg flex flex-col p-6 sm:p-8"
              }
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className={`text-xl font-medium ${dark ? "text-[var(--night-ink)]" : "text-[var(--ink)]"}`}>
                  {p.title}
                </h3>
                {dark && (
                  <span className="mono shrink-0 rounded-full border border-[var(--night-line)] px-2.5 py-1 text-xs text-[var(--night-muted)]">
                    основной
                  </span>
                )}
              </div>
              <p className={`mt-2 text-[15px] leading-relaxed ${dark ? "text-[var(--night-muted)]" : "text-[var(--ink-muted)]"}`}>
                {p.desc}
              </p>
              <p className="mt-6 text-[1.75rem] font-medium leading-none tracking-[-0.03em]">{p.price}</p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {p.includes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[15px] leading-snug">
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${dark ? "text-[var(--night-muted)]" : "text-[var(--ink-subtle)]"}`}
                      aria-hidden="true"
                    />
                    <span className={dark ? "text-[var(--night-ink)]" : "text-[var(--ink)]"}>{item}</span>
                  </li>
                ))}
              </ul>
              <SelectPackageLink slug={p.slug} className={`${dark ? "btn-inverse" : "btn-secondary"} mt-8 w-full`}>
                Оставить заявку
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SelectPackageLink>
            </li>
          );
        })}
      </ul>

      {platforms.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg font-medium text-[var(--ink)]">Отдельно по площадкам</h3>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {platforms.map((x) => (
              <li key={x.slug} className="card-bg flex flex-col p-5">
                <span className="font-medium leading-snug text-[var(--ink)]">{x.title}</span>
                {x.desc && <span className="mt-1.5 text-sm leading-snug text-[var(--ink-muted)]">{x.desc}</span>}
                <span className="mt-4 whitespace-nowrap text-[1.375rem] font-medium leading-none tracking-[-0.02em] text-[var(--ink)]">
                  {x.price}
                </span>
                <SelectPackageLink slug={x.slug} className="mt-4 inline-flex items-center gap-1.5 text-sm text-[var(--ink-muted)] hover:text-[var(--ink)]">
                  Оставить заявку
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </SelectPackageLink>
              </li>
            ))}
          </ul>
        </div>
      )}

      {extras.length > 0 && (
      <ul className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {extras.map((x) => (
          <li key={x.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6">
            <span className="shrink-0 font-medium text-[var(--ink)] sm:w-56">{x.title}</span>
            <span className="flex-1 text-[15px] text-[var(--ink-muted)]">{x.desc}</span>
            <span className="shrink-0 text-[15px] text-[var(--ink)]">{x.price}</span>
          </li>
        ))}
      </ul>
      )}
    </div>
  );
}
