"use client";

import type { MouseEvent, ReactNode } from "react";
import { SELECT_PACKAGE_EVENT, type SelectPackageDetail } from "@/lib/offer-data";

interface SelectPackageLinkProps {
  slug: string;
  /** For "Своя площадка": the site the visitor typed, carried into the form. */
  platform?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Takes the visitor to the request form with the package already chosen.
 * On the home page it scrolls to the form without a reload; elsewhere it opens /?package=…#request.
 */
export default function SelectPackageLink({ slug, platform, className, children }: SelectPackageLinkProps) {
  const extra = platform ? `&platform=${encodeURIComponent(platform)}` : "";
  const href = `/?package=${encodeURIComponent(slug)}${extra}#request`;

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname !== "/") return;
    const form = document.getElementById("request");
    if (!form) return;
    e.preventDefault();
    window.history.replaceState(null, "", href);
    window.dispatchEvent(new CustomEvent<SelectPackageDetail>(SELECT_PACKAGE_EVENT, { detail: { slug, platform } }));
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <a href={href} onClick={onClick} className={className}>
      {children}
    </a>
  );
}
