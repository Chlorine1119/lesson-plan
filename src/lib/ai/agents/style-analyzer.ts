import { buildStyleAnalyzePrompt } from "../prompts/style-analyzer";

export function buildStyleAnalyzeTask(historyPlans: string[]) {
  return buildStyleAnalyzePrompt(historyPlans);
}
