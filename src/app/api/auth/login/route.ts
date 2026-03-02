import { NextRequest } from "next/server";
import { z } from "zod";
import { ok, fail } from "../../_shared/response";

const schema = z.object({ email: z.string().email(), password: z.string().min(1) });

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = schema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 422);

  return ok({ message: "login stub", token: "demo-token" });
}
