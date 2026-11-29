"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/content";
import { ui } from "@/lib/i18n";

const withTrailingSlash = (path: string) =>
  path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;

export default function SiteHeader({
  lang,
  name,
  showId = true,
}: {
  lang: Lang;
  name: string;
  showId?: boolean;
}) {
  const pathname = usePathname() || "/";
  const t = ui[lang];
  const base = lang === "en" ? "" : "/id";
  const here = withTrailingSlash(pathname);
  const links = [
    { href: `${base}/`, label: t.nav.home },
    { href: `${base}/courses/`, label: t.nav.courses },
    { href: `${base}/research/`, label: t.nav.research },
    { href: `${base}/publications/`, label: t.nav.publications },
    { href: `${base}/activities/`, label: t.nav.activities },
  ];
  const otherHref =
    lang === "en" ? (here === "/" ? "/id/" : `/id${here}`) : here.replace(/^\/id/, "") || "/";

  return (
    <header className="sticky top-0 z-40 border-b border-sand-200 bg-sand-100/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-10 gap-y-3 px-7 py-4">
        <Link
          href={`${base}/`}
          className="font-serif text-2xl tracking-tight text-sand-900 transition-colors hover:text-clay-700"
        >
          {name || "Portfolio"}
        </Link>

        <nav
          aria-label={lang === "en" ? "Main navigation" : "Navigasi utama"}
          className="order-3 w-full sm:order-2 sm:flex sm:w-auto sm:flex-1 sm:items-center"
        >
          <ul className="flex w-full items-center font-mono text-[9px] uppercase tracking-tight sm:w-auto sm:gap-x-6 sm:text-[11px] sm:tracking-[0.16em]">
          {links.map((link, index) => {
            const active =
              here === link.href ||
              (link.href !== `${base}/` && here.startsWith(link.href));

            return (
              <li
                key={link.href}
                className={`relative flex min-w-0 flex-1 justify-center sm:flex-initial sm:justify-start ${
                  link.href === `${base}/` ? "hidden sm:flex" : ""
                }`}
              >
                {index > 1 ? (
                  <span
                    aria-hidden
                    className="absolute -left-px top-1/2 -translate-x-1/2 -translate-y-1/2 text-sand-300 sm:hidden"
                  >
                    |
                  </span>
                ) : null}
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-block transition-colors ${
                    active
                      ? "text-clay-700"
                      : "text-sand-500 hover:text-clay-700"
                  }`}
                >
                  {link.label}
                  {active ? (
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-1.5 h-px bg-clay-700/40"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
        </nav>

        {showId ? (
          <div className="order-2 ml-auto flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] sm:order-3">
            <Link
              href={lang === "en" ? here : otherHref}
              aria-current={lang === "en" ? "true" : undefined}
              className={
                lang === "en"
                  ? "text-clay-700"
                  : "text-sand-500 transition-colors hover:text-clay-700"
              }
            >
              EN
            </Link>
            <span className="text-sand-300">/</span>
            <Link
              href={lang === "id" ? here : otherHref}
              aria-current={lang === "id" ? "true" : undefined}
              className={
                lang === "id"
                  ? "text-clay-700"
                  : "text-sand-500 transition-colors hover:text-clay-700"
              }
            >
              ID
            </Link>
          </div>
        ) : null}
      </div>
    </header>
  );
}
