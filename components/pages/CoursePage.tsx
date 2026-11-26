import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import type { Lang } from "@/lib/content";
import { getChaptersForCourse, getCourses } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function CoursePage({ lang, slug }: { lang: Lang; slug: string }) {
  const t = ui[lang];
  const base = lang === "en" ? "" : "/id";
  const course = getCourses(lang).find((item) => item.slug === slug);

  if (!course) notFound();

  const chapters = getChaptersForCourse(lang, slug);

  return (
    <main>
      <div className="mx-auto max-w-6xl px-7 pt-10">
        <Link
          href={`${base}/courses/`}
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-sand-500 transition-colors hover:text-clay-700"
        >
          <ChevronLeftIcon className="size-3.5 transition-transform group-hover:-translate-x-1" />
          {t.courses.back}
        </Link>

        <div className="mt-6 border-t border-sand-200 pt-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay-700">
            {t.nav.courses}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-5xl font-medium tracking-tight text-sand-900 sm:text-6xl">
            {course.judul}
          </h1>
          {course.deskripsi ? (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-sand-600">
              {course.deskripsi}
            </p>
          ) : null}

          {course.topik?.length ? (
            <ul className="mt-6 flex flex-wrap gap-2">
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

          {course.body ? (
            <div className="mt-9 max-w-3xl">
              <Markdown>{course.body}</Markdown>
            </div>
          ) : null}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-7 pb-20 pt-12">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay-700">
          {t.courses.chapters(chapters.length)}
        </p>

        <div className="mt-5">
          {chapters.length ? (
            chapters.map((chapter, index) => (
              <section
                key={chapter.slug}
                className="grid gap-3 border-t border-sand-200 py-10 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-8"
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-clay-700">
                  {t.courses.chapter} {String(index + 1).padStart(2, "0")}
                </p>
                <div className="max-w-3xl">
                  <h2 className="font-serif text-2xl font-medium tracking-tight text-sand-900 sm:text-3xl">
                    {chapter.judul}
                  </h2>
                  {chapter.ringkasan ? (
                    <p className="mt-2 leading-relaxed text-sand-600">
                      {chapter.ringkasan}
                    </p>
                  ) : null}
                  <div className="mt-5">
                    <Markdown>{chapter.body}</Markdown>
                  </div>
                </div>
              </section>
            ))
          ) : (
            <p className="border-t border-sand-200 pt-8 text-sand-500">
              {t.courses.noChapters}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
