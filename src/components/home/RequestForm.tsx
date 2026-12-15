"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { CircleCheck, LoaderCircle } from "lucide-react";
import PhoneField from "@/components/PhoneField";
import { submitLead } from "@/lib/leads-client";
import {
  CUSTOM_PLATFORM_PRICE,
  CUSTOM_PLATFORM_SLUG,
  CUSTOM_PLATFORM_TITLE,
  PACKAGE_UNSURE,
  SELECT_PACKAGE_EVENT,
  type SelectPackageDetail,
} from "@/lib/offer-data";

const labelClass = "mb-2 block text-[15px] text-[var(--ink)]";

const emptyForm = { name: "", phone: "", companyUrl: "", packageSlug: "", platform: "", message: "" };

type PackageOption = { slug: string; title: string };

/** Application form for the main offer: contacts, link to the map card and the package. */
export default function RequestForm({ packages }: { packages: PackageOption[] }) {
  const packageTitle = (slug: string, platform: string): string => {
    if (slug === CUSTOM_PLATFORM_SLUG) {
      return `${CUSTOM_PLATFORM_TITLE}: ${platform.trim() || "не указана"}`.slice(0, 120);
    }
    return packages.find((p) => p.slug === slug)?.title ?? PACKAGE_UNSURE;
  };

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const isCustom = form.packageSlug === CUSTOM_PLATFORM_SLUG;

  // Package chosen on a card: from ?package= on load, or from the card button on this page.
  useEffect(() => {
    const pick = (slug: string | null, platform?: string | null) => {
      if (!slug) return;
      if (slug !== CUSTOM_PLATFORM_SLUG && !packages.some((p) => p.slug === slug)) return;
      setForm((f) => ({
        ...f,
        packageSlug: slug,
        platform: slug === CUSTOM_PLATFORM_SLUG ? (platform ?? f.platform).slice(0, 100) : f.platform,
      }));
      setSent(false);
    };
    const params = new URLSearchParams(window.location.search);
    pick(params.get("package"), params.get("platform"));

    const onSelect = (e: Event) => {
      const detail = (e as CustomEvent<SelectPackageDetail>).detail;
      pick(detail?.slug, detail?.platform);
      window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 400);
    };
    window.addEventListener(SELECT_PACKAGE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_PACKAGE_EVENT, onSelect);
  }, [packages]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isCustom && !form.platform.trim()) {
      setError("Напишите, какая площадка или сайт вам нужны.");
      return;
    }
    setLoading(true);
    setError("");
    const err = await submitLead({
      name: form.name,
      phone: form.phone,
      companyUrl: form.companyUrl,
      service: packageTitle(form.packageSlug, form.platform),
      message: form.message,
      type: "order",
    });
    setLoading(false);
    if (err) setError(err);
    else {
      setSent(true);
      setForm(emptyForm);
    }
  };

  if (sent) {
    return (
      <div className="flex min-h-[420px] flex-col items-start justify-center">
        <CircleCheck className="mb-4 h-10 w-10 text-[var(--success)]" aria-hidden="true" />
        <p className="heading-md">Заявка принята</p>
        <p className="mt-2 text-[var(--ink-muted)]">Посмотрим карточку и свяжемся с вами.</p>
        <button type="button" onClick={() => setSent(false)} className="btn-secondary btn-sm mt-6">
          Отправить ещё одну
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="request-name" className={labelClass}>
            Имя
          </label>
          <input
            ref={nameRef}
            id="request-name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="input-field"
            required
          />
        </div>
        <div>
          <label htmlFor="request-phone" className={labelClass}>
            Телефон
          </label>
          <PhoneField
            id="request-phone"
            value={form.phone}
            onChange={(phone) => setForm({ ...form, phone })}
            required
          />
        </div>
      </div>
      <div>
        <label htmlFor="request-card" className={labelClass}>
          Ссылка на карточку в Яндекс Картах или 2ГИС
        </label>
        <input
          id="request-card"
          type="text"
          inputMode="url"
          placeholder="yandex.ru/maps/org/…"
          value={form.companyUrl}
          onChange={(e) => setForm({ ...form, companyUrl: e.target.value })}
          className="input-field"
        />
      </div>
      <div>
        <label htmlFor="request-package" className={labelClass}>
          Пакет или площадка
        </label>
        <select
          id="request-package"
          value={form.packageSlug}
          onChange={(e) => setForm({ ...form, packageSlug: e.target.value })}
          className="input-field"
        >
          <option value="">{PACKAGE_UNSURE}</option>
          {packages.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.title}
            </option>
          ))}
          <option value={CUSTOM_PLATFORM_SLUG}>
            {CUSTOM_PLATFORM_TITLE} ({CUSTOM_PLATFORM_PRICE.toLowerCase()})
          </option>
        </select>
      </div>
      {isCustom && (
        <div>
          <label htmlFor="request-platform" className={labelClass}>
            Какая площадка или сайт
          </label>
          <input
            id="request-platform"
            type="text"
            maxLength={100}
            placeholder="Название или ссылка"
            value={form.platform}
            onChange={(e) => setForm({ ...form, platform: e.target.value })}
            className="input-field"
            required
          />
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Цена по уточнению: посмотрим площадку и ответим, сможем ли с ней работать.
          </p>
        </div>
      )}
      <div>
        <label htmlFor="request-message" className={labelClass}>
          Комментарий <span className="text-[var(--ink-subtle)]">(необязательно)</span>
        </label>
        <textarea
          id="request-message"
          rows={3}
          placeholder="Например: кафе, две точки, на негатив сейчас никто не отвечает"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="input-field resize-y"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-[var(--danger)]">
          {error}
        </p>
      )}

      <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[40ch] text-xs leading-relaxed text-[var(--ink-subtle)]">
          Отправляя заявку, вы соглашаетесь с{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--ink)]">
            политикой конфиденциальности
          </Link>
          .
        </p>
        <button type="submit" disabled={loading} className="btn-primary shrink-0 disabled:opacity-60">
          {loading && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
          {loading ? "Отправляем" : "Отправить заявку"}
        </button>
      </div>
    </form>
  );
}
