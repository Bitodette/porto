import type { Metadata } from "next";
import CoursesPage from "@/components/pages/CoursesPage";

export const metadata: Metadata = { title: "Mata Kuliah" };

export default function Page() {
  return <CoursesPage lang="id" />;
}
