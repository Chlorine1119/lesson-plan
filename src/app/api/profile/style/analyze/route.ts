import { ok } from "../../../_shared/response";

export async function POST() {
  return ok({ queued: true, message: "Style Analyzer 已加入任务队列" });
}
