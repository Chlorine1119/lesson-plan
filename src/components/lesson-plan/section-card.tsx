import { SectionToolbar } from "./section-toolbar";

type SourceType = "material" | "ai_generated" | "teacher_written";

const sourceLabel: Record<SourceType, string> = {
  material: "📂 素材引用",
  ai_generated: "🤖 AI 生成",
  teacher_written: "✏️ 教师原文"
};

export function SectionCard({
  section
}: {
  section: { id: string; title: string; content: string; sourceType: SourceType };
}) {
  return (
    <article className="rounded-xl border bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-semibold">{section.title}</h3>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs">{sourceLabel[section.sourceType]}</span>
      </div>
      <p className="mt-2 text-sm text-slate-700">{section.content}</p>
      <SectionToolbar />
    </article>
  );
}
