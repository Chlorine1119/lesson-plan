import type { RagflowParseResponse } from "./types";

const baseUrl = process.env.RAGFLOW_BASE_URL;
const apiKey = process.env.RAGFLOW_API_KEY;

function getHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey ?? ""}`
  };
}

export async function submitRagflowParse(payload: { fileUrl: string; materialId: string }) {
  if (!baseUrl) {
    throw new Error("RAGFLOW_BASE_URL is not configured");
  }

  const res = await fetch(`${baseUrl}/api/v1/parse`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    throw new Error(`RAGFlow submit failed: ${res.status}`);
  }

  return (await res.json()) as RagflowParseResponse;
}

export async function getRagflowParseResult(taskId: string) {
  if (!baseUrl) {
    throw new Error("RAGFLOW_BASE_URL is not configured");
  }

  const res = await fetch(`${baseUrl}/api/v1/parse/${taskId}`, { headers: getHeaders() });
  if (!res.ok) {
    throw new Error(`RAGFlow poll failed: ${res.status}`);
  }

  return (await res.json()) as RagflowParseResponse;
}
