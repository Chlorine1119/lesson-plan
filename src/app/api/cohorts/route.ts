import { NextRequest } from "next/server";
import { ok, fail } from "../_shared/response";
import { cohortSchema } from "@/lib/validators/cohort";

export async function GET(req: NextRequest) {
  const courseId = req.nextUrl.searchParams.get("course_id");
  return ok({ courseId, items: [] });
}

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = cohortSchema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 422);

  return ok({ id: crypto.randomUUID(), ...parsed.data }, { status: 201 });
}
