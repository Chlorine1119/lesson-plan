export function buildStyleAnalyzePrompt(historyPlans: string[]) {
  return [
    "你是教师风格分析助手。",
    "请输出 tone/structure/detail_focus/signature_patterns 的结构化 JSON。",
    `历史教案样本:
${historyPlans.join("
===
")}`
  ].join("

");
}
