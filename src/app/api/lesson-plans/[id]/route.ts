import { NextRequest } from "next/server";
import { ok } from "../../_shared/response";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return ok({ id, sections: [] });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const payload = await req.json();
  return ok({ id, ...payload });
}
