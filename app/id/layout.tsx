import { ChevronRightIcon } from "@heroicons/react/24/outline";
import type { Metadata } from "next";
import Link from "next/link";
import "../globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSettings } from "@/lib/content";
import { fraunces, inter, jetbrainsMono } from "../fonts";

export async function generateMetadata(): Promise<Metadata> {
  if (getSettings("en").aktifkan_id === false) {
    return {
      title: "Versi Bahasa Indonesia tidak tersedia",
      robots: { index: false, follow: false },
      icons: { icon: "/favicon.svg" },
    };
  }

  const settings = getSettings("id");

  return {
    title: {
      default: `${settings.nama} — ${settings.jabatan ?? "Portofolio Akademik"}`,
      template: `%s — ${settings.nama}`,
    },
    description: settings.bio,
    icons: { icon: "/favicon.svg" },
  };
}

export default function IdLayout({ children }: { children: React.ReactNode }) {
  const settings = getSettings("id");

  if (getSettings("en").aktifkan_id === false) {
    return (
      <html
        lang="id"
        className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      >
        <body className="flex min-h-screen flex-col bg-sand-100 font-sans text-sand-900 antialiased">
          <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-start justify-center px-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-clay-700">
              Bahasa Indonesia
            </p>
            <h1 className="mt-3 max-w-2xl font-serif text-4xl font-medium tracking-tight text-sand-900">
              Versi Bahasa Indonesia tidak tersedia.
            </h1>
            <Link
              href="/"
              className="group mt-8 inline-flex items-center gap-1.5 border-b border-clay-700 pb-1 font-mono text-[11px] uppercase tracking-[0.16em] text-clay-700 transition-colors hover:border-clay-900 hover:text-clay-900"
            >
              Buka situs bahasa Inggris
              <ChevronRightIcon className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </main>
        </body>
      </html>
    );
  }

  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-sand-100 font-sans text-sand-900 antialiased">
        <SiteHeader
          lang="id"
          name={settings.nama_navbar || settings.nama}
        />
        <div className="flex-1">{children}</div>
        <SiteFooter lang="id" name={settings.nama} email={settings.email} />
      </body>
    </html>
  );
}
