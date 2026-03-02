export function ReviewPanel() {
  return (
    <aside className="rounded-xl border bg-white p-4">
      <h3 className="font-semibold">上下文面板</h3>
      <ul className="mt-3 space-y-2 text-sm text-slate-600">
        <li>• 当前段引用素材原文</li>
        <li>• 对应课标要求</li>
        <li>• 学情偏好建议</li>
      </ul>
      <div className="mt-4 border-t pt-3 text-xs text-slate-500">底部操作：全部接受 / 导出 / 保存草稿</div>
    </aside>
  );
}
