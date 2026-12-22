import type { Metadata } from "next";
import { LandingHub } from "@/components/LandingView";
import { industryLandings } from "@/lib/landing-data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Ответы на отзывы для разных видов бизнеса",
  description:
    "Как мы работаем с отзывами ресторанов, клиник, салонов красоты, отелей, автосервисов, фитнес-клубов, продавцов на маркетплейсах и работодателей.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <LandingHub
      heroId="industries"
      variant="dawn"
      label="Для бизнеса"
      title="Отзывы для вашего вида бизнеса"
      lead="О ресторане и о клинике пишут о разном, и отвечать нужно по-разному. Выберите свой вид бизнеса."
      links={industryLandings.map((x) => ({ href: `/industries/${x.slug}`, name: x.name, meta: x.seoDescription }))}
    />
  );
}
