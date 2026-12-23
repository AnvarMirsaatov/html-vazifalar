export type Guide = {
  topic: string;
  explanation: string;
  example: string;
  check: string;
};

export type Task = {
  id: string;
  title: string;
  level: 1 | 2 | 3;
  goal: string;
  guide: Guide;
  target: { kind: "preview" } | { kind: "figma"; url: string };
};

export type Lesson = {
  id: string;
  title: string;
  icon: string;
  desc: string;
  code: string;
  tasks: Task[];
};

export type CourseSection = {
  id: string;
  name: string;
  lessons: Lesson[];
};
