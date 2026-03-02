import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-6 p-8">
      <h1 className="text-4xl font-bold">Lesson Plan AI</h1>
      <p className="text-lg text-slate-600">老师出骨架，AI 填肉。支持整合/生成/混合三种模式。</p>
      <div className="flex gap-3">
        <Link href="/login" className="rounded-lg bg-brand px-4 py-2 text-white">登录</Link>
        <Link href="/lesson-plans/new" className="rounded-lg border border-slate-300 px-4 py-2">新建教案</Link>
      </div>
    </main>
  );
}
