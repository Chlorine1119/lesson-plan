import { NextRequest } from "next/server";
import { ok } from "../../_shared/response";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return ok({ id, chunks: [] });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return ok({ deleted: id });
}
