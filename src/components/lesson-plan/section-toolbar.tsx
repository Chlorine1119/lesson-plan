export function SectionToolbar() {
  return (
    <div className="mt-3 flex flex-wrap gap-2 text-sm">
      <button className="rounded border px-2 py-1">编辑</button>
      <button className="rounded border px-2 py-1">重新生成</button>
      <button className="rounded border px-2 py-1">切换模式</button>
      <button className="rounded border px-2 py-1">接受</button>
    </div>
  );
}
