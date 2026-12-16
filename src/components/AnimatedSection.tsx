import type { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  /** Kept for existing call sites; the CSS reveal has no per-item delay. */
  delay?: number;
  direction?: "up" | "left" | "right" | "fade";
}

/**
 * Block that rises into place as it scrolls in, with CSS only (`.reveal` in globals.css).
 * No JavaScript: the content is visible straight away on slow connections and old phones,
 * and browsers without scroll-driven animations simply show it without the effect.
 */
export default function AnimatedSection({ children, className = "" }: AnimatedSectionProps) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
