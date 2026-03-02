import { PageHeader } from "@/components/ui/page-header";

export default function SettingsPage() {
  return (
    <div className="space-y-4">
      <PageHeader title="个人设置" description="教师风格、语言偏好、模型与导出模板" />
      <div className="rounded-xl border bg-white p-4 text-sm text-slate-600">风格 API: /api/profile/style</div>
    </div>
  );
}
