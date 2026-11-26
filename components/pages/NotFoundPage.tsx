import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import type { Lang } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function NotFoundPage({ lang }: { lang: Lang }) {
  const t = ui[lang];

  return (
    <main className="mx-auto flex min-h-[60vh] max-w-6xl flex-col items-start justify-center px-7 py-24">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay-700">404</p>
      <h1 className="mt-4 max-w-2xl font-serif text-5xl font-medium tracking-tight text-sand-900 sm:text-6xl">
        {t.notFound.title}
      </h1>
      <p className="mt-5 max-w-xl text-lg text-sand-600">{t.notFound.text}</p>
      <Link
        href={lang === "en" ? "/" : "/id/"}
        className="group mt-9 inline-flex items-center gap-1.5 border-b border-clay-700 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-clay-700 transition-colors hover:border-clay-900 hover:text-clay-900"
      >
        {t.notFound.back}
        <ChevronRightIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
      </Link>
    </main>
  );
}
