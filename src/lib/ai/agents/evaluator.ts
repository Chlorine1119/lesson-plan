import { buildEvaluatorPrompt } from "../prompts/evaluator";

export interface EvaluatorInput {
  syllabus: string;
  draft: string;
  mode: "integrate" | "generate" | "hybrid";
  cohortTags: string[];
}

export function buildEvaluatorTask(input: EvaluatorInput) {
  return buildEvaluatorPrompt(input);
}
