import { z } from "zod";

export const materialLinkSchema = z.object({
  title: z.string().min(1),
  url: z.string().url(),
  description: z.string().optional()
});

export const materialTextSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1)
});
