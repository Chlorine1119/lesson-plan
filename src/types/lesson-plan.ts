export type LessonPlanMode = "integrate" | "generate" | "hybrid";

export type SectionSourceType = "material" | "ai_generated" | "teacher_written";

export interface LessonPlanSection {
  id: string;
  title: string;
  content: string;
  sourceType: SectionSourceType;
  sourceRefs: Array<{ chunkId: string; filename?: string; page?: number }>;
  knowledgeTags: string[];
  mode: "integrate" | "generate" | "manual";
  teacherEdited: boolean;
}
