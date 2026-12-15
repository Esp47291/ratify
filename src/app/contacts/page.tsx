import type { Metadata } from "next";
import ContactsView from "@/components/ContactsView";
import { getSiteTexts } from "@/lib/site-texts";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Как связаться с ratify: Telegram, WhatsApp, почта и форма для сообщения.",
};

// Texts can change in /admin/texts.
export const revalidate = 60;

export default async function ContactsPage() {
  const t = await getSiteTexts();
  return <ContactsView title={t["contacts.title"]} lead={t["contacts.lead"]} />;
}
