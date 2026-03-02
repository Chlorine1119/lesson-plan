import { z } from "zod";

export const lessonPlanSchema = z.object({
  courseId: z.string().uuid(),
  cohortId: z.string().uuid().optional(),
  title: z.string().min(1),
  mode: z.enum(["integrate", "generate", "hybrid"]),
  skeleton: z.array(z.object({ title: z.string().min(1), notes: z.string().optional() }))
});

export const regenerateSectionSchema = z.object({
  sectionId: z.string().uuid(),
  mode: z.enum(["integrate", "generate", "manual"]).default("integrate")
});
