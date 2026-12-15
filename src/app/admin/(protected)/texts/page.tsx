import type { Metadata } from "next";
import { saveTextsAction } from "@/app/admin/(protected)/texts/actions";
import { Badge, Card } from "@/components/platform/ui";
import { db } from "@/db";
import { siteTexts } from "@/db/schema";
import { ensureAdmin } from "@/lib/auth";
import { guard } from "@/lib/db-guard";
import { TEXT_SECTIONS } from "@/lib/site-texts";

export const metadata: Metadata = {
  title: "Тексты сайта",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const inputClass =
  "w-full rounded-[var(--round-md)] border border-[var(--border-strong)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--ink)]";
const labelClass = "mb-1 block text-xs text-[var(--ink-muted)]";
const primaryButton =
  "rounded-[var(--round-md)] bg-[var(--ink)] px-4 py-2 text-sm font-medium text-white hover:opacity-90";

export default async function AdminTextsPage() {
  await ensureAdmin();
  const rows = await guard(
    () => db.select({ key: siteTexts.key, value: siteTexts.value }).from(siteTexts),
    [] as { key: string; value: string }[],
  );
  const saved = new Map(rows.map((r) => [r.key, r.value]));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-medium text-[var(--ink)]">Тексты сайта</h1>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">
          Тексты разделов главной. Сохранённое появится на сайте в течение минуты. Очистите поле, чтобы вернуть
          исходный текст. Цены пакетов и площадок — в разделе «Пакеты и цены».
        </p>
      </div>

      {TEXT_SECTIONS.map((section) => {
        const changed = section.fields.filter((f) => saved.has(f.key)).length;
        return (
          <Card
            key={section.id}
            title={section.title}
            action={changed > 0 ? <Badge tone="accent">изменено: {changed}</Badge> : undefined}
          >
            <form action={saveTextsAction} className="space-y-4">
              <input type="hidden" name="section" value={section.id} />
              <div className="grid gap-3 sm:grid-cols-2">
                {section.fields.map((field) => {
                  const value = saved.get(field.key) ?? field.default;
                  return (
                    <label key={field.key} className={`block ${field.long ? "sm:col-span-2" : ""}`}>
                      <span className={labelClass}>{field.label}</span>
                      {field.long ? (
                        <textarea
                          name={field.key}
                          rows={field.max > 3000 ? 16 : field.max > 600 ? 6 : 2}
                          maxLength={field.max}
                          defaultValue={value}
                          placeholder={field.default}
                          className={inputClass}
                        />
                      ) : (
                        <input
                          name={field.key}
                          maxLength={field.max}
                          defaultValue={value}
                          placeholder={field.default}
                          className={inputClass}
                        />
                      )}
                    </label>
                  );
                })}
              </div>
              <button type="submit" className={primaryButton}>
                Сохранить
              </button>
            </form>
          </Card>
        );
      })}
    </div>
  );
}
