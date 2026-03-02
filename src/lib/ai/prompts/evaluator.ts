export function buildEvaluatorPrompt(payload: {
  syllabus: string;
  draft: string;
  mode: "integrate" | "generate" | "hybrid";
  cohortTags: string[];
}) {
  return [
    "你是教案质量审查助手。",
    "检查：课标覆盖、学情匹配、结构完整、素材忠实度（整合模式）。",
    `模式:${payload.mode}`,
    `课标:
${payload.syllabus}`,
    `学情标签:${payload.cohortTags.join(",")}`,
    `教案草稿:
${payload.draft}`,
    "输出 JSON: {pass:boolean, issues:string[], suggestions:string[]}"
  ].join("

");
}
