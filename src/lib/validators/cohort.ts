import { z } from "zod";

export const cohortSchema = z.object({
  courseId: z.string().uuid(),
  className: z.string().min(1),
  academicYear: z.string().min(1),
  studentCount: z.number().int().nonnegative(),
  preferenceTags: z.array(z.string()).default([]),
  notes: z.string().optional().default("")
});
