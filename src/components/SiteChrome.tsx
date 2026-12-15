"use client";

import { usePathname } from "next/navigation";

/**
 * Маркетинговый хром сайта.
 *
 * Кабинеты платформы (/admin, /work, /r) — отдельный интерфейс, им шапка
 * и подвал агентства мешают. Проверяем путь на клиенте, чтобы не двигать
 * все страницы сайта в route group ради одного условия.
 * Шапка и подвал приходят готовыми из layout.tsx: подвал остаётся серверным и не тянет JS.
 */
const PLATFORM_PREFIXES = ["/admin", "/work", "/r"];

export default function SiteChrome({
  children,
  header,
  footer,
}: {
  children: React.ReactNode;
  header: React.ReactNode;
  footer: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const isPlatform = PLATFORM_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  if (isPlatform) {
    return <>{children}</>;
  }

  return (
    <>
      {header}
      {children}
      {footer}
    </>
  );
}
