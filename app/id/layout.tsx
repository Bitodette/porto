import type { Metadata } from "next";
import "../globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSettings } from "@/lib/content";
import { fraunces, inter, jetbrainsMono } from "../fonts";

export async function generateMetadata(): Promise<Metadata> {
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

  return (
    <html
      lang="id"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-sand-100 font-sans text-sand-900 antialiased">
        <SiteHeader lang="id" name={settings.nama} />
        <div className="flex-1">{children}</div>
        <SiteFooter lang="id" name={settings.nama} email={settings.email} />
      </body>
    </html>
  );
}
