import type { Metadata } from "next";
import "../globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getSettings } from "@/lib/content";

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
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-stone-50 text-stone-900 antialiased">
        <SiteHeader lang="en" name={settings.nama} />
        <div className="flex-1">{children}</div>
        <SiteFooter lang="en" name={settings.nama} email={settings.email} />
      </body>
    </html>
  );
}
