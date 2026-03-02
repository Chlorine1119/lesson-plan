import { NextRequest } from "next/server";
import { ok, fail } from "../../_shared/response";
import { cohortSchema } from "@/lib/validators/cohort";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const json = await req.json();
  const parsed = cohortSchema.partial().safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 422);

  return ok({ id, ...parsed.data });
}
