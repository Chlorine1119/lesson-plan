export function MaterialCard({ title, type, status }: { title: string; type: string; status: string }) {
  return (
    <article className="rounded-lg border bg-white p-3">
      <h4 className="font-medium">{title}</h4>
      <p className="mt-1 text-xs text-slate-500">{type} · {status}</p>
    </article>
  );
}
