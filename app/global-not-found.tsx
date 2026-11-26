import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import NotFoundPage from "@/components/pages/NotFoundPage";
import { getSettings } from "@/lib/content";
import { fraunces, inter, jetbrainsMono } from "./fonts";

export function generateMetadata(): Metadata {
  const settings = getSettings("en");

  return {
    title: `Page not found — ${settings.nama}`,
    description: "The page you are looking for does not exist.",
    icons: { icon: "/favicon.svg" },
  };
}

export default function GlobalNotFound() {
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
        <div className="flex-1">
          <NotFoundPage lang="en" />
        </div>
        <SiteFooter lang="en" name={settings.nama} email={settings.email} />
      </body>
    </html>
  );
}
