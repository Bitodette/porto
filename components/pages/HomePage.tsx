import {
  ArrowUpRightIcon,
  ChevronRightIcon,
  DocumentArrowDownIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";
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

function splitName(name: string, highlight?: string) {
  const target = highlight?.trim();
  const at = target ? name.toLowerCase().indexOf(target.toLowerCase()) : -1;

  if (target && at >= 0) {
    return [
      name.slice(0, at),
      name.slice(at, at + target.length),
      name.slice(at + target.length),
    ] as const;
  }

  const trimmed = name.trim();
  const cut = trimmed.lastIndexOf(" ");

  return cut > 0
    ? [trimmed.slice(0, cut + 1), trimmed.slice(cut + 1), ""] as const
    : ["", trimmed, ""] as const;
}

export default function HomePage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const settings = getSettings(lang);
  const activities = getActivities(lang).slice(0, 3);
  const base = lang === "en" ? "" : "/id";
  const nameParts = settings.nama.trim().split(/\s+/).filter(Boolean);
  const [nameBefore, nameMark, nameAfter] = splitName(
    settings.nama,
    settings.nama_sorot,
  );
  const initials =
    nameParts
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join("") || "P";

  const cards = [
    {
      href: `${base}/courses/`,
      title: t.nav.courses,
      text: t.home.cards.courses,
      meta: t.courses.count(getCourses(lang).length),
    },
    {
      href: `${base}/research/`,
      title: t.nav.research,
      text: t.home.cards.research,
      meta: t.research.count(getResearch(lang).length),
    },
    {
      href: `${base}/publications/`,
      title: t.nav.publications,
      text: t.home.cards.publications,
      meta: t.publications.count(getPublications(lang).length),
    },
    {
      href: `${base}/activities/`,
      title: t.nav.activities,
      text: t.home.cards.activities,
      meta: t.activities.count(getActivities(lang).length),
    },
  ];

  const history = [
    { title: t.home.employment, items: settings.pekerjaan ?? [] },
    { title: t.home.education, items: settings.pendidikan ?? [] },
  ].filter((group) => group.items.length > 0);

  return (
    <main>
      <section className="mx-auto max-w-6xl px-7 pb-16 pt-10 sm:pb-20 sm:pt-16">
        <div className="relative md:grid md:grid-cols-[minmax(0,1fr)_17rem] md:items-start md:gap-14">
          <div>
            <div className="pr-[4.5rem] md:pr-0">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay-700">
                {settings.jabatan ||
                  (lang === "en" ? "Academic Portfolio" : "Portofolio Akademik")}
              </p>
              <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2rem,10vw,3rem)] font-medium leading-[0.95] tracking-tight text-sand-900 sm:mt-5 sm:text-7xl lg:text-8xl">
                {nameBefore}
                {nameMark ? (
                  <span className="text-clay-600">{nameMark}</span>
                ) : null}
                {nameAfter}
              </h1>
            </div>

            {settings.gelar || settings.institusi ? (
              <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-serif text-lg text-sand-500 sm:mt-6 sm:text-2xl">
                {settings.gelar ? <span>{settings.gelar}</span> : null}
                {settings.gelar && settings.institusi ? (
                  <span aria-hidden className="text-sand-300">
                    ·
                  </span>
                ) : null}
                {settings.institusi ? <span>{settings.institusi}</span> : null}
              </p>
            ) : null}

            {settings.bio ? (
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-sand-600 sm:mt-7 sm:text-lg">
                {settings.bio}
              </p>
            ) : null}

            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 sm:mt-9">
              {settings.email ? (
                <a
                  href={`mailto:${settings.email}`}
                  className="group inline-flex items-center gap-2 border-b border-clay-700 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-clay-700 transition-colors hover:border-clay-900 hover:text-clay-900"
                >
                  <EnvelopeIcon className="size-4" />
                  {t.hero.email}
                  <ArrowUpRightIcon className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ) : null}
              {settings.cv ? (
                <a
                  href={settings.cv}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 border-b border-sand-300 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-sand-600 transition-colors hover:border-clay-700 hover:text-clay-700"
                >
                  <DocumentArrowDownIcon className="size-4" />
                  {t.hero.cv}
                </a>
              ) : null}
            </div>

            {settings.tautan?.length ? (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {settings.tautan.map((link) => (
                  <li key={`${link.label}-${link.url}`}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-sand-500 transition-colors hover:text-clay-700"
                    >
                      {link.label}
                      <ArrowUpRightIcon className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="absolute right-0 top-0 w-16 md:relative md:w-full md:max-w-[17rem] md:justify-self-end">
            <div
              aria-hidden
              className="absolute -left-2 -top-2 h-full w-full border border-sand-300 sm:-left-3 sm:-top-3"
            />
            {settings.foto ? (
              <div className="relative aspect-[4/5] overflow-hidden bg-tint">
                <Image
                  src={settings.foto}
                  alt={settings.nama}
                  fill
                  sizes="(min-width: 768px) 272px, 64px"
                  className="object-cover grayscale-[0.55]"
                />
              </div>
            ) : (
              <div className="relative flex aspect-[4/5] items-center justify-center bg-tint font-serif text-xl text-clay-700 sm:text-6xl">
                {initials}
              </div>
            )}
          </div>
        </div>
      </section>

      {history.length ? (
        <section className="mx-auto max-w-6xl px-7 pb-16 sm:pb-20">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay-700">
            {t.home.profile}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-sand-900">
            {t.home.history}
          </h2>

          <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
            {history.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand-500">
                  {group.title}
                </h3>
                <ul className="mt-4 border-t border-sand-300/70">
                  {group.items.map((item) => (
                    <li
                      key={`${item.judul}-${item.institusi ?? ""}-${item.periode ?? ""}`}
                      className="border-b border-sand-300/70 py-5"
                    >
                      <p className="font-serif text-xl font-medium tracking-tight text-sand-900">
                        {item.judul}
                      </p>
                      {item.institusi || item.periode ? (
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-sand-500">
                          {[item.institusi, item.periode]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      ) : null}
                      {item.keterangan ? (
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-sand-600">
                          {item.keterangan}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="border-y border-sand-200 bg-tint">
        <div className="mx-auto max-w-6xl px-7 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay-700">
                {t.nav.activities}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-sand-900">
                {t.home.recent}
              </h2>
            </div>
            <Link
              href={`${base}/activities/`}
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-sand-500 underline decoration-sand-300 underline-offset-4 transition-colors hover:text-clay-700 hover:decoration-clay-700/40"
            >
              {t.home.viewAll}
              <ChevronRightIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {activities.length ? (
            <ul className="mt-8 border-t border-sand-300/70">
              {activities.map((activity) => (
                <li
                  key={activity.slug}
                  className="grid gap-2 border-b border-sand-300/70 py-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8"
                >
                  <time className="font-mono text-[11px] uppercase tracking-[0.14em] text-sand-500">
                    {formatDate(activity.tanggal, lang)}
                  </time>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-sand-900">
                      {activity.judul}
                    </h3>
                    {activity.ringkasan ? (
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sand-600">
                        {activity.ringkasan}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 text-sand-500">{t.activities.empty}</p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-7 py-16">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay-700">
          {t.home.sections}
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-sand-900">
          {t.home.explore}
        </h2>
        <div className="mt-8 grid border-l border-t border-sand-200 sm:grid-cols-2">
          {cards.map((card, index) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative flex flex-col justify-between gap-10 border-b border-r border-sand-200 bg-sand-50/60 p-7 transition-colors hover:bg-sand-50"
            >
              <span
                aria-hidden
                className="absolute right-6 top-5 font-serif text-6xl leading-none text-ghost transition-colors group-hover:text-clay-200"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="max-w-[12rem] font-serif text-2xl font-medium tracking-tight text-sand-900 transition-colors group-hover:text-clay-700">
                  {card.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-sand-500">
                  {card.text}
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sand-500">
                  {card.meta}
                </span>
                <ChevronRightIcon className="size-4 text-sand-500 transition-all group-hover:translate-x-1 group-hover:text-clay-700" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
