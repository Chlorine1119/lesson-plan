import { NextRequest } from "next/server";
import { z } from "zod";
import { ok, fail } from "../../../_shared/response";

const schema = z.object({
  outputType: z.enum(["lesson_plan", "study_guide", "slides", "exercises", "homework"]),
  format: z.enum(["docx", "pdf", "markdown", "pptx"])
});

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const payload = await req.json();
  const parsed = schema.safeParse(payload);
  if (!parsed.success) return fail(parsed.error.message, 422);

  return ok({
    lessonPlanId: id,
    outputType: parsed.data.outputType,
    format: parsed.data.format,
    fileUrl: `/exports/${id}.${parsed.data.format}`
  });
}
