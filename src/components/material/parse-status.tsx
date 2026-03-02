export function ParseStatus({ status }: { status: "pending" | "processing" | "completed" | "failed" }) {
  const color = {
    pending: "text-slate-500",
    processing: "text-amber-600",
    completed: "text-emerald-600",
    failed: "text-red-600"
  }[status];

  return <span className={`text-xs ${color}`}>{status}</span>;
}
