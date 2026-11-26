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
      <PageHeader title={t.courses.title} intro={t.courses.intro} />

      <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        {courses.length ? (
          <ul className="grid gap-5 sm:grid-cols-2">
            {courses.map((course) => {
              const count = chapters.filter(
                (chapter) => chapter.mata_kuliah === course.slug,
              ).length;

              return (
                <li key={course.slug}>
                  <Link
                    href={`${base}/courses/${course.slug}/`}
                    className="group flex h-full flex-col rounded-2xl border border-sand-200 bg-sand-50 p-6 transition hover:-translate-y-0.5 hover:border-clay-700/30 hover:shadow-md"
                  >
                    <h2 className="font-serif text-xl font-semibold tracking-tight text-sand-900">
                      {course.judul}
                    </h2>
                    {course.deskripsi ? (
                      <p className="mt-3 text-sm leading-relaxed text-sand-600">
                        {course.deskripsi}
                      </p>
                    ) : null}

                    {course.topik?.length ? (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {course.topik.map((topic) => (
                          <li
                            key={topic}
                            className="rounded-full bg-sand-100 px-2.5 py-1 text-xs font-medium text-sand-600"
                          >
                            {topic}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    <p className="mt-auto pt-5 text-xs font-semibold uppercase tracking-wide text-clay-800">
                      {t.courses.chapters(count)} →
                    </p>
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
