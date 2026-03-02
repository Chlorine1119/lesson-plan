import { NextRequest } from "next/server";
import { z } from "zod";
import { ok, fail } from "../../_shared/response";

const schema = z.object({ name: z.string().min(1), email: z.string().email(), password: z.string().min(6) });

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = schema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.message, 422);

  return ok({ message: "signup stub", user: { id: crypto.randomUUID(), ...parsed.data } });
}
