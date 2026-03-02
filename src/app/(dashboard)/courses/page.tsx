import { PageHeader } from "@/components/ui/page-header";

export default function CoursesPage() {
  return (
    <div className="space-y-4">
      <PageHeader title="课程管理" description="管理 AP/IB/人教版课程与课标数据包" />
      <div className="rounded-xl border bg-white p-4 text-sm text-slate-600">课程列表 API: GET /api/courses</div>
    </div>
  );
}
