import type { ReactNode } from "react";
import Landscape, { type LandscapeVariant } from "@/components/Landscape";

/**
 * Page header on a landscape panel: the same sky and hills as the contact card on the home page,
 * used once per inner page (Prices, About, Contacts) so the pages share the home page's look
 * without heavy decoration. Text sits in the dark sky, with a light wash for readability.
 */
export default function PageHero({
  id,
  variant = "dawn",
  label,
  title,
  lead,
  align = "left",
  children,
}: {
  id: string;
  variant?: LandscapeVariant;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  children?: ReactNode;
}) {
  const center = align === "center";
  return (
    <div className="page-hero relative isolate mb-14 overflow-hidden rounded-[28px] px-6 pb-36 pt-10 sm:px-12 sm:pb-44 sm:pt-14">
      <Landscape id={`page-${id}`} variant={variant} className="absolute inset-0 -z-10 h-full w-full" />
      <div className="absolute inset-x-0 top-0 -z-10 h-2/3 bg-gradient-to-b from-[var(--bg)]/60 to-transparent" aria-hidden="true" />
      <div className={`rise ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
        <span className="section-label">{label}</span>
        <h1 className="heading-lg">{title}</h1>
        {lead ? <p className="lead mt-5 whitespace-pre-line">{lead}</p> : null}
        {children}
      </div>
    </div>
  );
}
