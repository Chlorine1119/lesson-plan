export function buildHybridPrompt(input: {
  syllabus: string;
  skeleton: string;
  sectionModes: Array<{ title: string; mode: "integrate" | "generate" | "manual" }>;
  materialChunks: string[];
}) {
  return [
    "你是教案混合模式助手。",
    "按段执行：integrate 段只用素材；generate 段可扩展；manual 段保留教师原文。",
    `课标:
${input.syllabus}`,
    `骨架:
${input.skeleton}`,
    `段落模式:${JSON.stringify(input.sectionModes)}`,
    `素材:
${input.materialChunks.join("
---
")}`
  ].join("

");
}
