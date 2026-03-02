import { NextRequest } from "next/server";
import { ok } from "../../_shared/response";

export async function GET() {
  return ok({
    tone: "清晰、鼓励式",
    structure: "问题导入→概念讲解→练习反馈",
    detail_focus: "例题详写",
    signature_patterns: ["设问引导", "中英对照术语"]
  });
}

export async function PUT(req: NextRequest) {
  const payload = await req.json();
  return ok(payload);
}
