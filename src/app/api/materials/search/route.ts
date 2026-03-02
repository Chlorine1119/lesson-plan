import { NextRequest } from "next/server";
import { ok } from "../../_shared/response";

export async function POST(req: NextRequest) {
  const payload = await req.json();
  return ok({ query: payload.query ?? "", items: [] });
}
