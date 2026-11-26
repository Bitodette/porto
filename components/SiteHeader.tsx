"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/content";
import { ui } from "@/lib/i18n";

const withTrailingSlash = (path: string) =>
  path === "/" ? "/" : `${path.replace(/\/+$/, "")}/`;

export default function SiteHeader({ lang, name }: { lang: Lang; name: string }) {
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
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
        <Link
          href={`${base}/`}
          className="font-serif text-lg font-semibold tracking-tight text-stone-900"
        >
          {name || "Portfolio"}
        </Link>

        <nav
          aria-label={lang === "en" ? "Main navigation" : "Navigasi utama"}
          className="order-3 w-full sm:order-2 sm:w-auto sm:flex-1"
        >
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
            {links.map((link) => {
              const active =
                here === link.href ||
                (link.href !== `${base}/` && here.startsWith(link.href));

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`transition-colors hover:text-teal-800 ${
                      active
                        ? "font-medium text-teal-800"
                        : "text-stone-600"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="order-2 ml-auto flex items-center gap-2 text-xs font-semibold sm:order-3">
          <Link
            href={lang === "en" ? here : otherHref}
            aria-current={lang === "en" ? "true" : undefined}
            className={
              lang === "en"
                ? "text-teal-800"
                : "text-stone-400 transition-colors hover:text-teal-800"
            }
          >
            EN
          </Link>
          <span className="text-stone-300">/</span>
          <Link
            href={lang === "id" ? here : otherHref}
            aria-current={lang === "id" ? "true" : undefined}
            className={
              lang === "id"
                ? "text-teal-800"
                : "text-stone-400 transition-colors hover:text-teal-800"
            }
          >
            ID
          </Link>
        </div>
      </div>
    </header>
  );
}
