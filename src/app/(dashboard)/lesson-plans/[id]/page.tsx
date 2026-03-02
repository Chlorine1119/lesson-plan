import { ReviewPanel } from "@/components/lesson-plan/review-panel";
import { SectionCard } from "@/components/lesson-plan/section-card";
import { PageHeader } from "@/components/ui/page-header";

const demoSections = [
  { id: "1", title: "导入", sourceType: "teacher_written", content: "通过问题导入，激活已有认知。" },
  { id: "2", title: "新授", sourceType: "material", content: "引用教材与教参素材完成概念讲解。" },
  { id: "3", title: "练习", sourceType: "ai_generated", content: "生成分层练习并附评价标准。" }
] as const;

export default async function LessonPlanDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="space-y-4">
      <PageHeader title={`教案审阅 #${id}`} description="逐段审阅、编辑、重生成、切换模式" />
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {demoSections.map((section) => (
            <SectionCard key={section.id} section={section} />
          ))}
        </div>
        <ReviewPanel />
      </div>
    </div>
  );
}
