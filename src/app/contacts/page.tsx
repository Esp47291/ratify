import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import ContactsView from "@/components/ContactsView";
import { getSiteTexts } from "@/lib/site-texts";

export const metadata: Metadata = pageMeta({
  title: "Контакты",
  description:
    "Напишите ratify в Telegram, WhatsApp или на почту и пришлите ссылку на карточку: посмотрим отзывы без ответа и предложим, с чего начать.",
  path: "/contacts",
});

// Texts can change in /admin/texts.
export const revalidate = 60;

export default async function ContactsPage() {
  const t = await getSiteTexts();
  return <ContactsView title={t["contacts.title"]} lead={t["contacts.lead"]} />;
}
