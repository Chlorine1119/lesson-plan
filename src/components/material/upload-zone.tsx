"use client";

import { useState } from "react";

export function UploadZone() {
  const [status, setStatus] = useState("等待上传");

  async function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const body = new FormData();
    body.append("file", file);

    setStatus("上传中...");
    const res = await fetch("/api/materials/upload", { method: "POST", body });
    setStatus(res.ok ? "上传成功，已进入解析队列" : "上传失败");
  }

  return (
    <div className="rounded-lg border border-dashed p-4">
      <input type="file" onChange={onFileChange} />
      <p className="mt-2 text-sm text-slate-600">{status}</p>
    </div>
  );
}
