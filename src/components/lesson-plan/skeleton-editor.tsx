"use client";

import { useState } from "react";

export function SkeletonEditor() {
  const [text, setText] = useState("导入
新授
练习
总结");

  return (
    <div className="space-y-3">
      <textarea
        className="min-h-40 w-full rounded border p-3"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="输入教学骨架，每行一个步骤"
      />
      <p className="text-xs text-slate-500">后端会将骨架结构化写入 lesson_plans.skeleton（JSONB）</p>
    </div>
  );
}
