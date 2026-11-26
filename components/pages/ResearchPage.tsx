import PageHeader from "@/components/PageHeader";
import Markdown from "@/components/Markdown";
import type { Lang } from "@/lib/content";
import { getResearch } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function ResearchPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const projects = getResearch(lang);

  return (
    <main>
      <PageHeader title={t.research.title} intro={t.research.intro} />

      <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <div className="max-w-4xl">
          {projects.length ? (
            <ul className="space-y-5">
              {projects.map((project) => (
                <li
                  key={project.slug}
                  className="rounded-2xl border border-stone-200 bg-white p-6"
                >
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    {project.tahun ? (
                      <span className="text-sm font-semibold text-teal-800">
                        {project.tahun}
                      </span>
                    ) : null}
                    <h2 className="font-serif text-xl font-semibold tracking-tight text-stone-900">
                      {project.judul}
                    </h2>
                  </div>

                  {project.ringkasan ? (
                    <p className="mt-3 leading-relaxed text-stone-600">
                      {project.ringkasan}
                    </p>
                  ) : null}

                  {project.body ? (
                    <details className="mt-4">
                      <summary className="cursor-pointer text-sm font-medium text-teal-800">
                        {t.research.details}
                      </summary>
                      <div className="mt-3">
                        <Markdown>{project.body}</Markdown>
                      </div>
                    </details>
                  ) : null}

                  {project.tautan ? (
                    <a
                      href={project.tautan}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-block text-sm font-medium text-teal-800 underline-offset-4 hover:underline"
                    >
                      {t.research.link} →
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-stone-500">{t.research.empty}</p>
          )}
        </div>
      </div>
    </main>
  );
}
