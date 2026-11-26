import type { Metadata } from "next";
import "../globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSettings } from "@/lib/content";
import { fraunces, inter, jetbrainsMono } from "../fonts";

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSettings("en");

  return {
    title: {
      default: `${settings.nama} — ${settings.jabatan ?? "Academic Portfolio"}`,
      template: `%s — ${settings.nama}`,
    },
    description: settings.bio,
    icons: { icon: "/favicon.svg" },
  };
}

export default function EnLayout({ children }: { children: React.ReactNode }) {
  const settings = getSettings("en");

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-sand-100 font-sans text-sand-900 antialiased">
        <SiteHeader
          lang="en"
          name={settings.nama_navbar || settings.nama}
          showId={settings.aktifkan_id !== false}
        />
        <div className="flex-1">{children}</div>
        <SiteFooter lang="en" name={settings.nama} email={settings.email} />
      </body>
    </html>
  );
}
