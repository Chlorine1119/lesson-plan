const modes = [
  { id: "integrate", title: "整合模式", desc: "严格基于素材重组，所有内容可溯源。" },
  { id: "generate", title: "生成模式", desc: "基于课标与学情生成新内容。" },
  { id: "hybrid", title: "混合模式", desc: "逐段选择素材引用 / AI 生成 / 手写。" }
] as const;

export function ModeSelector() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {modes.map((mode) => (
        <article key={mode.id} className="rounded-lg border p-3">
          <h3 className="font-medium">{mode.title}</h3>
          <p className="mt-1 text-sm text-slate-600">{mode.desc}</p>
        </article>
      ))}
    </div>
  );
}
