import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import type { Lang } from "@/lib/content";
import { ui } from "@/lib/i18n";

export default function SiteFooter({
  lang,
  name,
  email,
}: {
  lang: Lang;
  name: string;
  email?: string;
}) {
  return (
    <footer className="border-t border-sand-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-7 py-8 font-mono text-[11px] text-sand-500 sm:flex-row sm:items-center sm:justify-between">
        <p className="uppercase tracking-[0.14em]">
          © {new Date().getFullYear()} {name}. {ui[lang].footer.rights}
        </p>
        {email ? (
          <a
            href={`mailto:${email}`}
            className="group inline-flex items-center gap-1.5 transition-colors hover:text-clay-700"
          >
            {email}
            <ArrowUpRightIcon className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ) : null}
      </div>
    </footer>
  );
}
