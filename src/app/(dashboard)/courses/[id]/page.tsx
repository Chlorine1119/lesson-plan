import { PageHeader } from "@/components/ui/page-header";

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="space-y-4">
      <PageHeader title={`课程详情 #${id}`} description="包含学情档案管理与课标浏览" />
      <div className="rounded-xl border bg-white p-4 text-sm text-slate-600">学情档案 API: /api/cohorts?course_id={id}</div>
    </div>
  );
}
