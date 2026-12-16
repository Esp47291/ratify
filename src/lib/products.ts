import { asc } from "drizzle-orm";
import { db } from "@/db";
import { products } from "@/db/schema";
import {
  offerExtras,
  offerPackages,
  offerPlatforms,
  type OfferExtra,
  type OfferPackage,
  type OfferPlatform,
} from "@/lib/offer-data";

export interface Catalog {
  packages: OfferPackage[];
  platforms: OfferPlatform[];
  extras: OfferExtra[];
}

const defaults: Catalog = { packages: offerPackages, platforms: offerPlatforms, extras: offerExtras };

export function splitLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Packages and prices for the public site.
 *
 * Empty table or no database: the defaults from offer-data.ts.
 * A failed query also falls back to the defaults, so the price block never
 * breaks the page; the error goes to the server log.
 */
export async function getCatalog(): Promise<Catalog> {
  if (!process.env.DATABASE_URL) return defaults;

  try {
    const rows = await db
      .select()
      .from(products)
      .orderBy(asc(products.sortOrder), asc(products.id));

    if (rows.length === 0) return defaults;

    const shown = rows.filter((row) => row.visible === 1);
    return {
      packages: shown
        .filter((row) => row.kind === "package")
        .map((row) => ({
          slug: row.slug,
          title: row.title,
          desc: row.description,
          includes: splitLines(row.includes),
          price: row.price,
          featured: row.featured === 1,
        })),
      platforms: shown
        .filter((row) => row.kind === "platform")
        .map((row) => ({ slug: row.slug, title: row.title, desc: row.description, price: row.price })),
      extras: shown
        .filter((row) => row.kind === "extra")
        .map((row) => ({ title: row.title, desc: row.description, price: row.price })),
    };
  } catch (error) {
    console.error("Catalog query failed, showing default packages:", error);
    return defaults;
  }
}
