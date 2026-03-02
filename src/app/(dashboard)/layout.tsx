import Link from "next/link";

const nav = [
  { href: "/courses", label: "课程" },
  { href: "/materials", label: "素材" },
  { href: "/lesson-plans", label: "教案" },
  { href: "/settings", label: "设置" }
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen grid-cols-[220px_1fr]">
      <aside className="border-r bg-white p-4">
        <h2 className="mb-6 text-xl font-semibold">LessonPlan</h2>
        <nav className="space-y-2">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="block rounded px-3 py-2 hover:bg-slate-100">
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="p-6">{children}</main>
    </div>
  );
}
