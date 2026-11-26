import PageHeader from "@/components/PageHeader";
import Markdown from "@/components/Markdown";
import type { Lang } from "@/lib/content";
import { getPublications } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function PublicationsPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const publications = getPublications(lang);

  return (
    <main>
      <PageHeader title={t.publications.title} intro={t.publications.intro} />

      <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <div className="max-w-4xl">
          {publications.length ? (
            <ol className="space-y-6">
              {publications.map((publication) => (
                <li
                  key={publication.slug}
                  className="border-b border-stone-200 pb-6 last:border-b-0 last:pb-0"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-teal-800">
                    {publication.tahun}
                    {publication.wadah ? ` · ${publication.wadah}` : ""}
                  </p>
                  <h2 className="mt-2 font-serif text-xl font-semibold leading-snug tracking-tight text-stone-900">
                    {publication.judul}
                  </h2>
                  {publication.penulis ? (
                    <p className="mt-1 text-sm italic text-stone-600">
                      {publication.penulis}
                    </p>
                  ) : null}

                  {publication.body ? (
                    <details className="mt-3">
                      <summary className="cursor-pointer text-sm font-medium text-teal-800">
                        {t.publications.abstract}
                      </summary>
                      <div className="mt-3">
                        <Markdown>{publication.body}</Markdown>
                      </div>
                    </details>
                  ) : null}

                  {publication.tautan ? (
                    <a
                      href={publication.tautan}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block text-sm font-medium text-teal-800 underline-offset-4 hover:underline"
                    >
                      {t.publications.link} →
                    </a>
                  ) : null}
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-stone-500">{t.publications.empty}</p>
          )}
        </div>
      </div>
    </main>
  );
}
