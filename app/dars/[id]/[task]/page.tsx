import { notFound } from "next/navigation";
import { findLesson, lessons } from "@/features/course/catalog";
import TaskView from "@/features/task/TaskView";

export const dynamicParams = false;
export function generateStaticParams() {
  return lessons.flatMap((lesson) =>
    lesson.tasks.map((task) => ({ id: lesson.id, task: task.id })),
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ id: string; task: string }>;
}) {
  const { id, task } = await params;
  const entry = findLesson(id);
  const selected = entry?.lesson.tasks.find((t) => t.id === task);
  if (!entry || !selected) notFound();
  return <TaskView lesson={entry.lesson} task={selected} />;
}
