import { buildIntegratePrompt } from "../prompts/writer-integrate";
import { buildGeneratePrompt } from "../prompts/writer-generate";
import { buildHybridPrompt } from "../prompts/writer-hybrid";

export type WriterMode = "integrate" | "generate" | "hybrid";

export interface WriterInput {
  mode: WriterMode;
  syllabus: string;
  skeleton: string;
  cohortTags: string[];
  styleDescription: string;
  materialChunks: string[];
  sectionModes?: Array<{ title: string; mode: "integrate" | "generate" | "manual" }>;
}

export function buildWriterPrompt(input: WriterInput) {
  if (input.mode === "integrate") {
    return buildIntegratePrompt({
      syllabus: input.syllabus,
      skeleton: input.skeleton,
      cohortTags: input.cohortTags,
      styleDescription: input.styleDescription,
      materialChunks: input.materialChunks
    });
  }

  if (input.mode === "generate") {
    return buildGeneratePrompt({
      syllabus: input.syllabus,
      skeleton: input.skeleton,
      cohortTags: input.cohortTags,
      styleDescription: input.styleDescription
    });
  }

  return buildHybridPrompt({
    syllabus: input.syllabus,
    skeleton: input.skeleton,
    sectionModes: input.sectionModes ?? [],
    materialChunks: input.materialChunks
  });
}
