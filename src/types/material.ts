export type MaterialType = "pdf" | "docx" | "text" | "link" | "image" | "ppt";

export interface MaterialChunk {
  id: string;
  content: string;
  knowledgeTags: string[];
  contentType: "concept" | "example" | "experiment" | "summary" | "exercise";
  difficultyLevel: "basic" | "medium" | "advanced";
}
