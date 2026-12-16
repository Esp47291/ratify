"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { eq, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { offerExtras, offerPackages, offerPlatforms } from "@/lib/offer-data";

async function assertAdmin(): Promise<void> {
  if (!(await isAdmin())) {
    throw new Error("Требуется вход в кабинет владельца");
  }
}

function field(formData: FormData, key: string, max: number): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function readProduct(formData: FormData) {
  const rawKind = field(formData, "kind", 20);
  const kind = rawKind === "extra" || rawKind === "platform" ? rawKind : "package";
  const order = Number(formData.get("sortOrder"));
  return {
    kind,
    title: field(formData, "title", 120),
    price: field(formData, "price", 60),
    description: field(formData, "description", 400),
    includes: field(formData, "includes", 1500),
    featured: kind === "package" && formData.get("featured") === "on" ? 1 : 0,
    visible: formData.get("visible") === "on" ? 1 : 0,
    sortOrder: Number.isFinite(order) ? Math.max(0, Math.min(999, Math.trunc(order))) : 0,
  };
}

/** Public pages that show packages, plus this admin page. */
function refresh(): void {
  revalidatePath("/");
  revalidatePath("/prices");
  revalidatePath("/admin/products");
}

/** Only one package is the dark "main" card. */
async function keepSingleFeatured(id: number): Promise<void> {
  await db.update(products).set({ featured: 0 }).where(ne(products.id, id));
}

export async function createProductAction(formData: FormData): Promise<void> {
  await assertAdmin();
  const data = readProduct(formData);
  if (!data.title || !data.price) return;

  const [created] = await db
    .insert(products)
    .values({ ...data, slug: `p-${randomBytes(4).toString("hex")}` })
    .returning({ id: products.id });

  if (data.featured) await keepSingleFeatured(created.id);
  refresh();
}

export async function updateProductAction(formData: FormData): Promise<void> {
  await assertAdmin();
  const id = Number(formData.get("id"));
  const data = readProduct(formData);
  if (!Number.isInteger(id) || id <= 0 || !data.title || !data.price) return;

  await db
    .update(products)
    .set({ ...data, updatedAt: sql`now()` })
    .where(eq(products.id, id));

  if (data.featured) await keepSingleFeatured(id);
  refresh();
}

export async function deleteProductAction(formData: FormData): Promise<void> {
  await assertAdmin();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id <= 0) return;

  await db.delete(products).where(eq(products.id, id));
  refresh();
}

/** Copies the packages the site shows today into the table, so they can be edited. */
export async function importDefaultProductsAction(): Promise<void> {
  await assertAdmin();
  const [{ count }] = await db.select({ count: sql<number>`count(*)::int` }).from(products);
  if (count > 0) return;

  await db.insert(products).values([
    ...offerPackages.map((p, i) => ({
      slug: p.slug,
      kind: "package",
      title: p.title,
      description: p.desc,
      includes: p.includes.join("\n"),
      price: p.price,
      featured: p.featured ? 1 : 0,
      sortOrder: (i + 1) * 10,
    })),
    ...offerPlatforms.map((x, i) => ({
      slug: x.slug,
      kind: "platform",
      title: x.title,
      description: x.desc,
      price: x.price,
      sortOrder: (offerPackages.length + i + 1) * 10,
    })),
    ...offerExtras.map((x, i) => ({
      slug: `extra-${i + 1}`,
      kind: "extra",
      title: x.title,
      description: x.desc,
      price: x.price,
      sortOrder: (offerPackages.length + offerPlatforms.length + i + 1) * 10,
    })),
  ]);
  refresh();
}
