import type { Metadata } from "next";
import CoursePage from "@/components/pages/CoursePage";
import { getCourses } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getCourses("en").map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourses("en").find((item) => item.slug === slug);

  return { title: course?.judul ?? "Course" };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return <CoursePage lang="en" slug={slug} />;
}
