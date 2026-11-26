import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import type { Lang } from "@/lib/content";
import { getChapters, getCourses } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function CoursesPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const base = lang === "en" ? "" : "/id";
  const courses = getCourses(lang);
  const chapters = getChapters(lang);

  return (
    <main>
      <PageHeader
        title={t.courses.title}
        intro={t.courses.intro}
        eyebrow={t.courses.count(courses.length)}
      />

      <div className="mx-auto max-w-6xl px-7 pb-20">
        {courses.length ? (
          <ul className="border-b border-sand-200">
            {courses.map((course, index) => {
              const count = chapters.filter(
                (chapter) => chapter.mata_kuliah === course.slug,
              ).length;

              return (
                <li key={course.slug}>
                  <Link
                    href={`${base}/courses/${course.slug}/`}
                    className="group grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-t border-sand-200 px-2 py-8 transition-colors hover:bg-tint sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:px-4"
                  >
                    <span className="hidden pt-2 font-mono text-xs text-sand-500 sm:block">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h2 className="font-serif text-3xl font-medium tracking-tight text-sand-900 transition-colors group-hover:text-clay-700">
                        {course.judul}
                      </h2>
                      {course.deskripsi ? (
                        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-sand-600">
                          {course.deskripsi}
                        </p>
                      ) : null}

                      {course.topik?.length ? (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {course.topik.map((topic) => (
                            <li
                              key={topic}
                              className="border border-sand-200 bg-sand-50 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-sand-500"
                            >
                              {topic}
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-clay-700">
                        {t.courses.chapters(count)}
                      </p>
                    </div>

                    <ChevronRightIcon className="mt-2 size-5 text-sand-500 transition-all group-hover:translate-x-1 group-hover:text-clay-700" />
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="text-sand-500">{t.courses.empty}</p>
        )}
      </div>
    </main>
  );
}
