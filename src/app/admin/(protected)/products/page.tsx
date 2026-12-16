import type { Metadata } from "next";
import { asc } from "drizzle-orm";
import {
  createProductAction,
  deleteProductAction,
  importDefaultProductsAction,
  updateProductAction,
} from "@/app/admin/(protected)/products/actions";
import { Badge, Card, Empty } from "@/components/platform/ui";
import { db } from "@/db";
import { products } from "@/db/schema";
import { ensureAdmin } from "@/lib/auth";
import { guard } from "@/lib/db-guard";

export const metadata: Metadata = {
  title: "Пакеты и цены",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const inputClass =
  "w-full rounded-[var(--round-md)] border border-[var(--border-strong)] bg-white px-3 py-2 text-sm outline-none focus:border-[var(--ink)]";
const labelClass = "mb-1 block text-xs text-[var(--ink-muted)]";
const primaryButton =
  "rounded-[var(--round-md)] bg-[var(--ink)] px-4 py-2 text-sm font-medium text-white hover:opacity-90";

type Product = typeof products.$inferSelect;

/** Same fields for a new product and for editing one. */
function ProductFields({ product }: { product?: Product }) {
  const key = product ? `p${product.id}` : "new";
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="block">
        <span className={labelClass}>Название *</span>
        <input name="title" required maxLength={120} defaultValue={product?.title} className={inputClass} />
      </label>
      <label className="block">
        <span className={labelClass}>Цена *</span>
        <input
          name="price"
          required
          maxLength={60}
          defaultValue={product?.price}
          placeholder="480 ₽ за ответ, от 9 900 ₽/мес или Индивидуально"
          className={inputClass}
        />
      </label>
      <label className="block sm:col-span-2">
        <span className={labelClass}>Описание</span>
        <textarea name="description" rows={2} maxLength={400} defaultValue={product?.description} className={inputClass} />
      </label>
      <label className="block sm:col-span-2">
        <span className={labelClass}>Что входит, только для пакета: каждый пункт с новой строки</span>
        <textarea name="includes" rows={4} maxLength={1500} defaultValue={product?.includes} className={inputClass} />
      </label>
      <label className="block">
        <span className={labelClass}>Где показывать</span>
        <select name="kind" defaultValue={product?.kind ?? "package"} className={inputClass}>
          <option value="package">Карточка пакета</option>
          <option value="platform">Мини-карточка площадки</option>
          <option value="extra">Строка под карточками</option>
        </select>
      </label>
      <label className="block">
        <span className={labelClass}>Порядок: меньше число, выше на сайте</span>
        <input
          name="sortOrder"
          type="number"
          min={0}
          max={999}
          defaultValue={product?.sortOrder ?? 100}
          className={inputClass}
        />
      </label>
      <div className="flex flex-wrap gap-x-6 gap-y-2 sm:col-span-2">
        <label htmlFor={`${key}-visible`} className="flex items-center gap-2 text-sm text-[var(--ink)]">
          <input
            id={`${key}-visible`}
            name="visible"
            type="checkbox"
            defaultChecked={product ? product.visible === 1 : true}
            className="h-4 w-4"
          />
          Показывать на сайте
        </label>
        <label htmlFor={`${key}-featured`} className="flex items-center gap-2 text-sm text-[var(--ink)]">
          <input
            id={`${key}-featured`}
            name="featured"
            type="checkbox"
            defaultChecked={product?.featured === 1}
            className="h-4 w-4"
          />
          Основной пакет (тёмная карточка)
        </label>
      </div>
    </div>
  );
}

export default async function AdminProductsPage() {
  await ensureAdmin();
  const list = await guard(
    () => db.select().from(products).orderBy(asc(products.sortOrder), asc(products.id)),
    [] as Product[]
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-medium text-[var(--ink)]">Пакеты и цены</h1>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">
          Что вы сохраните здесь, появится на главной и на странице цен в течение минуты.
        </p>
      </div>

      {list.length === 0 && (
        <Card title="Сейчас на сайте стандартные пакеты">
          <Empty>
            Чтобы их править, перенесите их сюда. На сайте ничего не изменится, пока вы не сохраните правку.
          </Empty>
          <form action={importDefaultProductsAction} className="mt-4">
            <button type="submit" className={primaryButton}>
              Перенести пакеты сюда
            </button>
          </form>
        </Card>
      )}

      {list.map((product) => (
        <Card
          key={product.id}
          title={product.title}
          action={
            <span className="flex gap-1.5">
              {product.featured === 1 && <Badge tone="accent">основной</Badge>}
              {product.visible === 0 && <Badge>скрыт</Badge>}
            </span>
          }
        >
          <form action={updateProductAction} className="space-y-4">
            <input type="hidden" name="id" value={product.id} />
            <ProductFields product={product} />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button type="submit" className={primaryButton}>
                Сохранить
              </button>
              <details className="text-sm">
                <summary className="cursor-pointer text-[var(--ink-muted)] hover:text-[var(--ink)]">Удалить</summary>
                <button
                  type="submit"
                  formAction={deleteProductAction}
                  formNoValidate
                  className="mt-2 rounded-[var(--round-md)] border border-[var(--danger)] px-3 py-1.5 text-sm text-[var(--danger)]"
                >
                  Удалить «{product.title}» навсегда
                </button>
              </details>
            </div>
          </form>
        </Card>
      ))}

      <Card title="Добавить продукт">
        <form action={createProductAction} className="space-y-4">
          <ProductFields />
          <button type="submit" className={primaryButton}>
            Добавить на сайт
          </button>
        </form>
      </Card>
    </div>
  );
}
