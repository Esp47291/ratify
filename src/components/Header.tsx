"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import OrderModal, { preloadOrderModal } from "@/components/LazyOrderModal";
import { TELEGRAM_URL } from "@/lib/contacts";

/**
 * Top menu: plain links, no dropdowns (owner's decision 2026-12-15).
 * "Услуги" leads to the services block on the home page; the service pages are linked at the bottom of /prices.
 */
const nav = [
  { href: "/#services", label: "Услуги" },
  { href: "/prices", label: "Цены" },
  { href: "/about", label: "О нас" },
  { href: "/contacts", label: "Контакты" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [orderOpen, setOrderOpen] = useState(false);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Close the mobile menu when the route changes (e.g. browser back): adjust state during render, not in an effect
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Fetch the order form's code once the page is idle, so it opens without a wait
  useEffect(() => {
    if (document.documentElement.hasAttribute("data-lite")) return; // data saver: load on click only
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(preloadOrderModal);
    else {
      const t = window.setTimeout(preloadOrderModal, 2500);
      return () => window.clearTimeout(t);
    }
  }, []);

  // Escape closes the mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMobile();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen, closeMobile]);

  // Lock page scroll under the mobile menu
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const solid = scrolled || mobileOpen;
  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  return (
    <>
      {/* Plain CSS animations (menu-fade, menu-drop in globals.css): no animation library on every page */}
      {mobileOpen && (
        <div
          className="menu-fade fixed inset-0 z-40 bg-[rgba(0,0,0,0.6)] lg:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
        <div className="relative mx-auto max-w-[1240px]">
          <div
            className={`flex h-16 items-center justify-between gap-4 rounded-2xl border pl-5 pr-2.5 transition-[background-color,border-color,box-shadow] duration-300 ${
              solid
                ? "border-[var(--border)] bg-white/95 shadow-[0_8px_30px_-12px_rgba(10,10,11,0.15)] backdrop-blur-md"
                : "border-[var(--border)] bg-white/75 backdrop-blur-md"
            }`}
          >
            <Link href="/" className="text-[var(--ink)]" aria-label="ratify, на главную">
              <Logo />
            </Link>

            <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Основное меню">
              {nav.map((entry) => (
                <Link
                  key={entry.href}
                  href={entry.href}
                  aria-current={isActive(entry.href) ? "page" : undefined}
                  className={`rounded-lg px-3.5 py-2 text-[15px] transition-colors hover:bg-[var(--surface-muted)] ${
                    isActive(entry.href) ? "text-[var(--ink)] underline decoration-1 underline-offset-[6px]" : "text-[var(--ink)]"
                  }`}
                >
                  {entry.label}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary btn-sm">
                Задать вопрос
              </a>
              <button type="button" onClick={() => setOrderOpen(true)} className="btn-primary btn-sm">
                Оставить заявку
              </button>
            </div>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--ink)] transition-colors hover:bg-[var(--surface-muted)] lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="header-mobile-menu"
              aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile menu */}
          {mobileOpen && (
              <div
                id="header-mobile-menu"
                className="menu-drop absolute inset-x-0 top-[calc(100%+8px)] flex max-h-[calc(100dvh-92px)] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-[0_24px_60px_-20px_rgba(10,10,11,0.25)] lg:hidden"
              >
                <div className="flex-1 overflow-y-auto overscroll-contain px-2 py-2">
                  {nav.map((entry) => (
                    <Link
                      key={entry.href}
                      href={entry.href}
                      onClick={closeMobile}
                      className="block border-b border-[var(--border)] px-3 py-3.5 text-base text-[var(--ink)] last:border-0"
                    >
                      {entry.label}
                    </Link>
                  ))}
                </div>
                <div className="grid gap-2 border-t border-[var(--border)] p-3 min-[420px]:grid-cols-2">
                  <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    Задать вопрос
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setOrderOpen(true);
                    }}
                    className="btn-primary"
                  >
                    Оставить заявку
                  </button>
                </div>
              </div>
          )}
        </div>
      </header>

      {orderOpen && <OrderModal isOpen onClose={() => setOrderOpen(false)} />}
    </>
  );
}
