import { NextRequest } from "next/server";
import { ok, fail } from "../../_shared/response";
import { materialTextSchema } from "@/lib/validators/material";

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = materialTextSchema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 422);

  return ok({ id: crypto.randomUUID(), ...parsed.data }, { status: 201 });
}
