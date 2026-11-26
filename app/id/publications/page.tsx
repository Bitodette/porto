import type { Metadata } from "next";
import PublicationsPage from "@/components/pages/PublicationsPage";

export const metadata: Metadata = { title: "Publikasi" };

export default function Page() {
  return <PublicationsPage lang="id" />;
}
