import { NextRequest } from "next/server";
import { toSSEChunk } from "@/lib/ai/stream";

export async function POST(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const stream = new ReadableStream({
    async start(controller) {
      controller.enqueue(new TextEncoder().encode(toSSEChunk({ step: "start", id })));
      controller.enqueue(new TextEncoder().encode(toSSEChunk({ step: "section", section: "导入" })));
      controller.enqueue(new TextEncoder().encode(toSSEChunk({ step: "section", section: "新授" })));
      controller.enqueue(new TextEncoder().encode(toSSEChunk({ step: "done" })));
      controller.close();
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache"
    }
  });
}
