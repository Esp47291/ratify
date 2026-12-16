import type { Metadata } from "next";
import { seoMeta } from "@/lib/seo";
import ContactsView from "@/components/ContactsView";
import { getSiteTexts } from "@/lib/site-texts";

export function generateMetadata(): Promise<Metadata> {
  return seoMeta("contacts", "/contacts");
}

// Texts can change in /admin/texts.
export const revalidate = 60;

export default async function ContactsPage() {
  const t = await getSiteTexts();
  return <ContactsView title={t["contacts.title"]} lead={t["contacts.lead"]} />;
}
