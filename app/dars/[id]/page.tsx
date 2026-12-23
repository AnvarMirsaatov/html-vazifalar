import { notFound } from "next/navigation";
import { findLesson, lessons } from "@/features/course/catalog";
import LessonView from "@/features/course/LessonView";

export const dynamicParams = false;
export const generateStaticParams = () => lessons.map(({ id }) => ({ id }));

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const entry = findLesson(id);
  if (!entry) notFound();
  return <LessonView {...entry} />;
}
