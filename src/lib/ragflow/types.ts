export type RagflowParseStatus = "pending" | "processing" | "completed" | "failed";

export interface RagflowChunk {
  content: string;
  chunkIndex: number;
  sourcePage?: number;
  sourcePosition?: string;
}

export interface RagflowParseResponse {
  taskId: string;
  status: RagflowParseStatus;
  chunks?: RagflowChunk[];
}
