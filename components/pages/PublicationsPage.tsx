import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import Disclosure from "@/components/Disclosure";
import Markdown from "@/components/Markdown";
import PageHeader from "@/components/PageHeader";
import type { Lang } from "@/lib/content";
import { getPublications } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function PublicationsPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const publications = getPublications(lang);

  return (
    <main>
      <PageHeader
        title={t.publications.title}
        intro={t.publications.intro}
        eyebrow={t.publications.count(publications.length)}
      />

      <div className="mx-auto max-w-6xl px-7 pb-20">
        {publications.length ? (
          <ol className="border-b border-sand-200">
            {publications.map((publication, index) => (
              <li
                key={publication.slug}
                className="grid gap-3 border-t border-sand-200 py-9 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-6"
              >
                <span className="pt-0.5 font-mono text-xs text-sand-500">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="max-w-3xl">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-clay-700">
                    {publication.tahun}
                    {publication.wadah ? ` · ${publication.wadah}` : ""}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-medium leading-snug tracking-tight text-sand-900">
                    {publication.judul}
                  </h2>
                  {publication.penulis ? (
                    <p className="mt-2 text-sm text-sand-500">{publication.penulis}</p>
                  ) : null}

                  {publication.body ? (
                    <Disclosure label={t.publications.abstract}>
                      <Markdown>{publication.body}</Markdown>
                    </Disclosure>
                  ) : null}

                  {publication.tautan ? (
                    <a
                      href={publication.tautan}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-clay-700 transition-colors hover:text-clay-900"
                    >
                      {t.publications.link}
                      <ArrowTopRightOnSquareIcon className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sand-500">{t.publications.empty}</p>
        )}
      </div>
    </main>
  );
}
