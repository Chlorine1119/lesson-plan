import { NextRequest } from "next/server";
import { ok, fail } from "../../../_shared/response";
import { z } from "zod";

const schema = z.object({ targetAcademicYear: z.string().min(1) });

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const json = await req.json();
  const parsed = schema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 422);

  return ok({ inheritedFrom: id, targetAcademicYear: parsed.data.targetAcademicYear });
}
