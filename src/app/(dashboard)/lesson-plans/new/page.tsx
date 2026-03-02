import { SkeletonEditor } from "@/components/lesson-plan/skeleton-editor";
import { ModeSelector } from "@/components/lesson-plan/mode-selector";
import { UploadZone } from "@/components/material/upload-zone";
import { PageHeader } from "@/components/ui/page-header";

export default function NewLessonPlanPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="新建教案" description="5 步流程：课程 → 骨架 → 素材 → 模式 → 生成" />
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 font-semibold">Step 1: 课程选择</h2>
        <p className="text-sm text-slate-600">从已创建课程中选择课标体系与具体课程。</p>
      </section>
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 font-semibold">Step 2: 教学骨架</h2>
        <SkeletonEditor />
      </section>
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 font-semibold">Step 3: 素材投喂</h2>
        <UploadZone />
      </section>
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 font-semibold">Step 4: 模式选择</h2>
        <ModeSelector />
      </section>
      <section className="rounded-xl border bg-white p-4">
        <h2 className="mb-3 font-semibold">Step 5: 生成</h2>
        <p className="text-sm text-slate-600">调用 /api/lesson-plans/[id]/generate（SSE 流式输出）。</p>
      </section>
    </div>
  );
}
