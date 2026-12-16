"use client";

import dynamic from "next/dynamic";

/**
 * The order form, loaded only when someone opens it: its code stays out of the first page load.
 * Header warms it up in idle time (preloadOrderModal), so the first click on a slow connection is quick too.
 */
const LazyOrderModal = dynamic(() => import("@/components/OrderModal"), { ssr: false });

export function preloadOrderModal() {
  void import("@/components/OrderModal");
}

export default LazyOrderModal;
