import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/content";
import {
  formatDate,
  getActivities,
  getCourses,
  getPublications,
  getResearch,
  getSettings,
} from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function HomePage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const settings = getSettings(lang);
  const activities = getActivities(lang).slice(0, 3);
  const base = lang === "en" ? "" : "/id";
  const initials =
    settings.nama
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join("") || "P";

  const cards = [
    {
      href: `${base}/courses/`,
      title: t.nav.courses,
      text: t.home.cards.courses,
      count: getCourses(lang).length,
    },
    {
      href: `${base}/research/`,
      title: t.nav.research,
      text: t.home.cards.research,
      count: getResearch(lang).length,
    },
    {
      href: `${base}/publications/`,
      title: t.nav.publications,
      text: t.home.cards.publications,
      count: getPublications(lang).length,
    },
    {
      href: `${base}/activities/`,
      title: t.nav.activities,
      text: t.home.cards.activities,
      count: getActivities(lang).length,
    },
  ];

  return (
    <main>
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-16 pt-14 sm:px-8 sm:pt-20 md:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal-800">
            {settings.jabatan ||
              (lang === "en" ? "Academic Portfolio" : "Portofolio Akademik")}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
            {settings.nama}
          </h1>
          {settings.gelar ? (
            <p className="mt-2 text-lg text-stone-500">{settings.gelar}</p>
          ) : null}
          {settings.institusi ? (
            <p className="mt-1 text-lg text-stone-600">{settings.institusi}</p>
          ) : null}

          {settings.bio ? (
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-700">
              {settings.bio}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            {settings.email ? (
              <a
                href={`mailto:${settings.email}`}
                className="rounded-full bg-stone-900 px-4 py-2 text-sm font-medium text-stone-50 transition-colors hover:bg-teal-900"
              >
                {t.hero.email}
              </a>
            ) : null}
            {settings.cv ? (
              <a
                href={settings.cv}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:border-teal-800 hover:text-teal-800"
              >
                {t.hero.cv}
              </a>
            ) : null}
            {settings.tautan?.map((link) => (
              <a
                key={`${link.label}-${link.url}`}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-teal-800 underline-offset-4 hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs">
          {settings.foto ? (
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-stone-200 shadow-sm">
              <Image
                src={settings.foto}
                alt={settings.nama}
                fill
                sizes="(min-width: 768px) 320px, 80vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-gradient-to-br from-teal-800 to-stone-800 font-serif text-6xl text-stone-50 shadow-sm">
              {initials}
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white/60">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-stone-900">
              {t.home.recent}
            </h2>
            <Link
              href={`${base}/activities/`}
              className="text-sm font-medium text-teal-800 underline-offset-4 hover:underline"
            >
              {t.home.viewAll} →
            </Link>
          </div>

          {activities.length ? (
            <ul className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
              {activities.map((activity) => (
                <li
                  key={activity.slug}
                  className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <time className="text-sm text-stone-500">
                    {formatDate(activity.tanggal, lang)}
                  </time>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-stone-900">
                      {activity.judul}
                    </h3>
                    {activity.ringkasan ? (
                      <p className="mt-1 text-sm leading-relaxed text-stone-600">
                        {activity.ringkasan}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-stone-500">{t.activities.empty}</p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8">
        <h2 className="font-serif text-2xl font-semibold tracking-tight text-stone-900">
          {t.home.explore}
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex items-start justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-teal-700/30 hover:shadow-sm"
            >
              <div>
                <h3 className="font-serif text-lg font-medium text-stone-900">
                  {card.title}
                </h3>
                <p className="mt-1 text-sm text-stone-500">
                  {card.text}
                  {card.count > 0 ? ` · ${card.count}` : ""}
                </p>
              </div>
              <span
                aria-hidden
                className="text-stone-300 transition group-hover:translate-x-0.5 group-hover:text-teal-800"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
