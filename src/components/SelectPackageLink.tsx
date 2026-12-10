"use client";

import type { MouseEvent, ReactNode } from "react";
import { SELECT_PACKAGE_EVENT } from "@/lib/offer-data";

interface SelectPackageLinkProps {
  slug: string;
  className?: string;
  children: ReactNode;
}

/**
 * Takes the visitor to the request form with the package already chosen.
 * On the home page it scrolls to the form without a reload; elsewhere it opens /?package=…#request.
 */
export default function SelectPackageLink({ slug, className, children }: SelectPackageLinkProps) {
  const href = `/?package=${encodeURIComponent(slug)}#request`;

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname !== "/") return;
    const form = document.getElementById("request");
    if (!form) return;
    e.preventDefault();
    window.history.replaceState(null, "", href);
    window.dispatchEvent(new CustomEvent(SELECT_PACKAGE_EVENT, { detail: slug }));
    form.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <a href={href} onClick={onClick} className={className}>
      {children}
    </a>
  );
}
