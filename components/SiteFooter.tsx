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
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-5 py-8 text-sm text-sand-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {name}. {ui[lang].footer.rights}
        </p>
        {email ? (
          <a href={`mailto:${email}`} className="transition-colors hover:text-clay-800">
            {email}
          </a>
        ) : null}
      </div>
    </footer>
  );
}
