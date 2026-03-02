import { UploadZone } from "@/components/material/upload-zone";
import { PageHeader } from "@/components/ui/page-header";

export default function MaterialUploadPage() {
  return (
    <div className="space-y-4">
      <PageHeader title="上传素材" description="上传后将进入异步解析队列" />
      <UploadZone />
    </div>
  );
}
