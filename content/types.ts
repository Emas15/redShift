export const serviceIds = ["iam", "s3", "glue"] as const;

export type ServiceId = (typeof serviceIds)[number];

export type Dialect = "data-engineer" | "general";

export type Language = "en" | "banglish";

export type Level = "beginner" | "intermediate" | "advanced";

export type Copy = Record<Language, string>;

export type Quiz = {
  prompt: Copy;
  options: Copy[];
  answerIndex: number;
  why: Copy;
};

export type ServiceContent = {
  id: ServiceId;
  name: string;
  icon: string;
  docUrl: string;
  videoUrl: string;
  card: Copy;
  whatItIs: Copy;
  whatItDoes: Copy;
  breakdown: Copy[];
  example: Copy;
  lifecycle: Copy[];
  bestPractice: Copy;
  costNote: Copy;
  quiz: Quiz;
};
