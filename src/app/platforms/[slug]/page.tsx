import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingView from "@/components/LandingView";
import { getIndustry, getPlatform, platformLandings } from "@/lib/landing-data";
import { getCatalog } from "@/lib/products";
import { pageMeta } from "@/lib/seo";

// The price comes from /admin/products.
export const revalidate = 60;

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return platformLandings.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getPlatform(slug);
  if (!page) return {};
  return pageMeta({ title: page.seoTitle, description: page.seoDescription, path: `/platforms/${page.slug}` });
}

export default async function PlatformPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getPlatform(slug);
  if (!page) return notFound();

  const catalog = await getCatalog();
  const price = catalog.platforms.find((p) => p.slug === page.priceSlug)?.price;
  const related = page.industries.flatMap((industrySlug) => {
    const industry = getIndustry(industrySlug);
    return industry ? [{ href: `/industries/${industry.slug}`, name: industry.name }] : [];
  });

  return (
    <LandingView
      page={page}
      heroId={`platform-${page.slug}`}
      variant="sage"
      price={price}
      relatedTitle="Для кого это особенно важно"
      related={related}
      moreHref="/platforms"
      moreLabel="Другие площадки"
    />
  );
}
