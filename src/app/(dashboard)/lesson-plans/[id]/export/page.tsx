import { PageHeader } from "@/components/ui/page-header";

export default async function LessonPlanExportPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="space-y-4">
      <PageHeader title={`导出教案 #${id}`} description="支持 Word / PDF / Markdown" />
      <div className="rounded-xl border bg-white p-4 text-sm text-slate-600">导出 API: POST /api/lesson-plans/{id}/export</div>
    </div>
  );
}
