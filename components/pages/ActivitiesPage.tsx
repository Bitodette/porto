import PageHeader from "@/components/PageHeader";
import Markdown from "@/components/Markdown";
import type { Lang } from "@/lib/content";
import { formatDate, getActivities } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function ActivitiesPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const activities = getActivities(lang);

  return (
    <main>
      <PageHeader title={t.activities.title} intro={t.activities.intro} />

      <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
        <div className="max-w-4xl">
          {activities.length ? (
            <ol className="border-l-2 border-stone-200 pl-6">
              {activities.map((activity) => (
                <li key={activity.slug} className="relative pb-10 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-stone-50 bg-teal-700"
                  />
                  <time className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                    {formatDate(activity.tanggal, lang)}
                  </time>
                  <h2 className="mt-1 font-serif text-xl font-semibold tracking-tight text-stone-900">
                    {activity.judul}
                  </h2>
                  {activity.ringkasan ? (
                    <p className="mt-2 leading-relaxed text-stone-600">
                      {activity.ringkasan}
                    </p>
                  ) : null}
                  {activity.body ? (
                    <details className="mt-3">
                      <summary className="cursor-pointer text-sm font-medium text-teal-800">
                        {t.activities.details}
                      </summary>
                      <div className="mt-3">
                        <Markdown>{activity.body}</Markdown>
                      </div>
                    </details>
                  ) : null}
                </li>
              ))}
            </ol>
          ) : (
            <p className="text-stone-500">{t.activities.empty}</p>
          )}
        </div>
      </div>
    </main>
  );
}
