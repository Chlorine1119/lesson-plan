import { NextRequest } from "next/server";
import { ok, fail } from "../../_shared/response";

const MAX_FILE_SIZE = 20 * 1024 * 1024;

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file");

  if (!(file instanceof File)) {
    return fail("Missing file", 422);
  }

  if (file.size > MAX_FILE_SIZE) {
    return fail("File too large", 413);
  }

  return ok({ id: crypto.randomUUID(), filename: file.name, parseStatus: "pending" }, { status: 201 });
}
