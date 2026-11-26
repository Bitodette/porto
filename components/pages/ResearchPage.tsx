import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/outline";
import Disclosure from "@/components/Disclosure";
import Markdown from "@/components/Markdown";
import PageHeader from "@/components/PageHeader";
import type { Lang } from "@/lib/content";
import { getResearch } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function ResearchPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const projects = getResearch(lang);

  return (
    <main>
      <PageHeader
        title={t.research.title}
        intro={t.research.intro}
        eyebrow={t.research.count(projects.length)}
      />

      <div className="mx-auto max-w-6xl px-7 pb-20">
        {projects.length ? (
          <ul className="border-b border-sand-200">
            {projects.map((project, index) => (
              <li
                key={project.slug}
                className="grid gap-3 border-t border-sand-200 py-9 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-clay-700">
                  {project.tahun || String(index + 1).padStart(2, "0")}
                </p>

                <div>
                  <h2 className="max-w-3xl font-serif text-2xl font-medium tracking-tight text-sand-900 sm:text-3xl">
                    {project.judul}
                  </h2>

                  {project.ringkasan ? (
                    <p className="mt-3 max-w-3xl leading-relaxed text-sand-600">
                      {project.ringkasan}
                    </p>
                  ) : null}

                  {project.body ? (
                    <Disclosure label={t.research.details}>
                      <Markdown>{project.body}</Markdown>
                    </Disclosure>
                  ) : null}

                  {project.tautan ? (
                    <a
                      href={project.tautan}
                      target="_blank"
                      rel="noreferrer"
                      className="group mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-clay-700 transition-colors hover:text-clay-900"
                    >
                      {t.research.link}
                      <ArrowTopRightOnSquareIcon className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sand-500">{t.research.empty}</p>
        )}
      </div>
    </main>
  );
}
