export function buildIntegratePrompt(input: {
  syllabus: string;
  skeleton: string;
  cohortTags: string[];
  styleDescription: string;
  materialChunks: string[];
}) {
  return [
    "你是教案整合助手。",
    "要求：严格按骨架结构；所有内容可溯源；每段标注来源。",
    `课标要求:
${input.syllabus}`,
    `教学骨架:
${input.skeleton}`,
    `学情标签:${input.cohortTags.join(",")}`,
    `教师风格:${input.styleDescription}`,
    `素材:
${input.materialChunks.join("
---
")}`
  ].join("

");
}
