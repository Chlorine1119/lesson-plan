import { z } from "zod";

export const courseSchema = z.object({
  name: z.string().min(1),
  subject: z.string().min(1),
  gradeLevel: z.string().min(1),
  curriculumType: z.string().min(1),
  syllabusData: z.record(z.any()).optional()
});
