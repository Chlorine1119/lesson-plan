import { NextRequest } from "next/server";
import { ok, fail } from "../_shared/response";
import { lessonPlanSchema } from "@/lib/validators/lesson-plan";

export async function GET() {
  return ok([]);
}

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = lessonPlanSchema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 422);

  return ok({ id: crypto.randomUUID(), ...parsed.data, status: "draft" }, { status: 201 });
}
