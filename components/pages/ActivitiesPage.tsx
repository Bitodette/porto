import Disclosure from "@/components/Disclosure";
import Markdown from "@/components/Markdown";
import PageHeader from "@/components/PageHeader";
import type { Lang } from "@/lib/content";
import { formatDate, getActivities } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function ActivitiesPage({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const activities = getActivities(lang);

  return (
    <main>
      <PageHeader
        title={t.activities.title}
        intro={t.activities.intro}
        eyebrow={t.activities.count(activities.length)}
      />

      <div className="mx-auto max-w-6xl px-7 pb-20">
        {activities.length ? (
          <ol className="border-b border-sand-200">
            {activities.map((activity, index) => (
              <li
                key={activity.slug}
                className="grid gap-3 border-t border-sand-200 py-9 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8"
              >
                <div>
                  <time className="font-mono text-[11px] uppercase tracking-[0.14em] text-clay-700">
                    {formatDate(activity.tanggal, lang)}
                  </time>
                  <span className="mt-1.5 block font-mono text-[11px] text-sand-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div>
                  <h2 className="max-w-3xl font-serif text-2xl font-medium tracking-tight text-sand-900 sm:text-3xl">
                    {activity.judul}
                  </h2>
                  {activity.ringkasan ? (
                    <p className="mt-3 max-w-3xl leading-relaxed text-sand-600">
                      {activity.ringkasan}
                    </p>
                  ) : null}
                  {activity.body ? (
                    <Disclosure label={t.activities.details}>
                      <Markdown>{activity.body}</Markdown>
                    </Disclosure>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sand-500">{t.activities.empty}</p>
        )}
      </div>
    </main>
  );
}
