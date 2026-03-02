import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";

export default function LessonPlansPage() {
  return (
    <div className="space-y-4">
      <PageHeader title="教案列表" description="查看草稿、审阅中和已完成教案" />
      <Link href="/lesson-plans/new" className="inline-block rounded bg-brand px-4 py-2 text-white">新建教案</Link>
      <div className="rounded-xl border bg-white p-4 text-sm text-slate-600">列表 API: GET /api/lesson-plans</div>
    </div>
  );
}
