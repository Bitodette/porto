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
      <div className="mx-auto max-w-5xl px-5 pb-10 pt-14 sm:px-8 sm:pt-20">
        <Link
          href={`${base}/courses/`}
          className="text-sm font-medium text-teal-800 underline-offset-4 hover:underline"
        >
          ← {t.courses.back}
        </Link>
        <h1 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
          {course.judul}
        </h1>
        {course.deskripsi ? (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">
            {course.deskripsi}
          </p>
        ) : null}

        {course.topik?.length ? (
          <ul className="mt-5 flex flex-wrap gap-2">
            {course.topik.map((topic) => (
              <li
                key={topic}
                className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-600"
              >
                {topic}
              </li>
            ))}
          </ul>
        ) : null}

        {course.body ? (
          <div className="mt-8 max-w-2xl">
            <Markdown>{course.body}</Markdown>
          </div>
        ) : null}
      </div>

      <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <div className="max-w-3xl">
          {chapters.length ? (
            chapters.map((chapter, index) => (
              <section
                key={chapter.slug}
                className="border-t border-stone-200 py-8 first:border-t-0 first:pt-0"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-800">
                  {t.courses.chapter} {index + 1}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-stone-900">
                  {chapter.judul}
                </h2>
                {chapter.ringkasan ? (
                  <p className="mt-2 text-stone-600">{chapter.ringkasan}</p>
                ) : null}
                <div className="mt-5">
                  <Markdown>{chapter.body}</Markdown>
                </div>
              </section>
            ))
          ) : (
            <p className="border-t border-stone-200 pt-8 text-stone-500">
              {t.courses.noChapters}
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
