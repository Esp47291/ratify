"use server";

import { revalidatePath } from "next/cache";
import { eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { siteTexts } from "@/db/schema";
import { isAdmin } from "@/lib/auth";
import { TEXT_SECTIONS } from "@/lib/site-texts";

/**
 * Saves one section of /admin/texts.
 * Only keys of that section are read. An empty field, or the default text,
 * removes the owner's version so the site shows the default again.
 */
export async function saveTextsAction(formData: FormData): Promise<void> {
  if (!(await isAdmin())) {
    throw new Error("Требуется вход в кабинет владельца");
  }

  const section = TEXT_SECTIONS.find((s) => s.id === formData.get("section"));
  if (!section) return;

  const toDelete: string[] = [];
  for (const field of section.fields) {
    const raw = formData.get(field.key);
    if (typeof raw !== "string") continue;
    const value = raw.replace(/\r\n/g, "\n").trim().slice(0, field.max);

    if (!value || value === field.default) {
      toDelete.push(field.key);
      continue;
    }
    await db
      .insert(siteTexts)
      .values({ key: field.key, value })
      .onConflictDoUpdate({ target: siteTexts.key, set: { value, updatedAt: sql`now()` } });
  }

  if (toDelete.length === 1) {
    await db.delete(siteTexts).where(eq(siteTexts.key, toDelete[0]));
  } else if (toDelete.length > 1) {
    await db.delete(siteTexts).where(inArray(siteTexts.key, toDelete));
  }

  revalidatePath("/");
  revalidatePath("/prices");
  revalidatePath("/about");
  revalidatePath("/contacts");
  revalidatePath("/services/[slug]", "page");
  revalidatePath("/admin/texts");
}
