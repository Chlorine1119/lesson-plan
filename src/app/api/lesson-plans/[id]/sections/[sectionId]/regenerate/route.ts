import { NextRequest } from "next/server";
import { ok, fail } from "../../../../../_shared/response";
import { regenerateSectionSchema } from "@/lib/validators/lesson-plan";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string; sectionId: string }> }) {
  const { id, sectionId } = await params;
  const payload = await req.json();
  const parsed = regenerateSectionSchema.safeParse({ ...payload, sectionId });
  if (!parsed.success) return fail(parsed.error.message, 422);

  return ok({ lessonPlanId: id, sectionId, regenerated: true, mode: parsed.data.mode });
}
