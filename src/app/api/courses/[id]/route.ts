import { NextRequest } from "next/server";
import { ok, fail } from "../../_shared/response";
import { courseSchema } from "@/lib/validators/course";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const json = await req.json();
  const parsed = courseSchema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 422);

  return ok({ id, ...parsed.data });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return ok({ deleted: id });
}
