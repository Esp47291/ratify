import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingView from "@/components/LandingView";
import { getIndustry, getPlatform, industryLandings } from "@/lib/landing-data";
import { getCatalog } from "@/lib/products";
import { pageMeta } from "@/lib/seo";

// Platform prices come from /admin/products.
export const revalidate = 60;

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industryLandings.map((x) => ({ slug: x.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustry(slug);
  if (!page) return {};
  return pageMeta({ title: page.seoTitle, description: page.seoDescription, path: `/industries/${page.slug}` });
}

export default async function IndustryPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getIndustry(slug);
  if (!page) return notFound();

  const catalog = await getCatalog();
  const related = page.platforms.flatMap((platformSlug) => {
    const platform = getPlatform(platformSlug);
    if (!platform) return [];
    const price = catalog.platforms.find((p) => p.slug === platform.priceSlug)?.price;
    return [{ href: `/platforms/${platform.slug}`, name: `Ответы: ${platform.name}`, meta: price }];
  });

  return (
    <LandingView
      page={page}
      heroId={`industry-${page.slug}`}
      variant="dawn"
      relatedTitle="Где отвечаем на отзывы"
      related={related}
      moreHref="/industries"
      moreLabel="Другие виды бизнеса"
    />
  );
}
