import type { Metadata } from "next";
import { LandingHub } from "@/components/LandingView";
import { platformLandings } from "@/lib/landing-data";
import { getCatalog } from "@/lib/products";
import { pageMeta } from "@/lib/seo";

// Prices come from /admin/products.
export const revalidate = 60;

export const metadata: Metadata = pageMeta({
  title: "Ответы на отзывы на площадках",
  description:
    "Отвечаем на отзывы в Яндекс Картах, 2ГИС, Google, на Отзовике, IRecommend, Zoon, ПроДокторов, Авито, маркетплейсах, Banki.ru, DreamJob и hh.ru. Цена за ответ на каждой площадке.",
  path: "/platforms",
});

export default async function PlatformsPage() {
  const catalog = await getCatalog();
  return (
    <LandingHub
      heroId="platforms"
      variant="sage"
      label="Площадки"
      title="Где мы отвечаем на отзывы"
      lead="Карты, отзовики, маркетплейсы и сайты о работодателях. У каждой площадки свои правила, и ответы мы пишем с их учётом."
      links={platformLandings.map((x) => ({
        href: `/platforms/${x.slug}`,
        name: x.name,
        meta: catalog.platforms.find((p) => p.slug === x.priceSlug)?.price,
      }))}
    />
  );
}
