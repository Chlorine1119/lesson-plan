import { NextRequest } from "next/server";
import { ok } from "../../../../_shared/response";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string; sectionId: string }> }) {
  const { id, sectionId } = await params;
  const payload = await req.json();
  return ok({ lessonPlanId: id, sectionId, ...payload });
}
