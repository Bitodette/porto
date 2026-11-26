import type { Metadata } from "next";
import ActivitiesPage from "@/components/pages/ActivitiesPage";

export const metadata: Metadata = { title: "Aktivitas" };

export default function Page() {
  return <ActivitiesPage lang="id" />;
}
