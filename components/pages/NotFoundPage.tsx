import Link from "next/link";
import type { Lang } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function NotFoundPage({ lang }: { lang: Lang }) {
  const t = ui[lang];

  return (
    <main className="mx-auto max-w-3xl px-5 py-24 text-center sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-teal-800">404</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-stone-900">
        {t.notFound.title}
      </h1>
      <p className="mt-4 text-stone-600">{t.notFound.text}</p>
      <Link
        href={lang === "en" ? "/" : "/id/"}
        className="mt-8 inline-block rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-stone-50 transition-colors hover:bg-teal-900"
      >
        {t.notFound.back}
      </Link>
    </main>
  );
}
