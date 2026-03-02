import { create } from "zustand";

type Section = {
  id: string;
  title: string;
  content: string;
  sourceType: "material" | "ai_generated" | "teacher_written";
};

type LessonPlanState = {
  sections: Section[];
  setSections: (sections: Section[]) => void;
  updateSection: (id: string, patch: Partial<Section>) => void;
};

export const useLessonPlanStore = create<LessonPlanState>((set) => ({
  sections: [],
  setSections: (sections) => set({ sections }),
  updateSection: (id, patch) =>
    set((state) => ({
      sections: state.sections.map((section) => (section.id === id ? { ...section, ...patch } : section))
    }))
}));
