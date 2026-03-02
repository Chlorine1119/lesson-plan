export function buildGeneratePrompt(input: {
  syllabus: string;
  skeleton: string;
  cohortTags: string[];
  styleDescription: string;
}) {
  return [
    "你是教案生成助手。",
    "要求：按骨架完整生成，标注 [🤖 AI 生成]，匹配学情与风格。",
    `课标要求:
${input.syllabus}`,
    `教学骨架:
${input.skeleton}`,
    `学情标签:${input.cohortTags.join(",")}`,
    `教师风格:${input.styleDescription}`
  ].join("

");
}
