import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";

export default function MaterialsPage() {
  return (
    <div className="space-y-4">
      <PageHeader title="素材库" description="上传、解析、搜索和复用素材" />
      <Link href="/materials/upload" className="inline-block rounded bg-brand px-4 py-2 text-white">上传素材</Link>
      <div className="rounded-xl border bg-white p-4 text-sm text-slate-600">支持 PDF / Word / 文本 / 链接</div>
    </div>
  );
}
