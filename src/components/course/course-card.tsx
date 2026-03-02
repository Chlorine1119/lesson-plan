export function CourseCard({ name, curriculum }: { name: string; curriculum: string }) {
  return (
    <article className="rounded-lg border bg-white p-3">
      <h4 className="font-medium">{name}</h4>
      <p className="text-xs text-slate-500">{curriculum}</p>
    </article>
  );
}
