# Lesson Plan AI

面向 AP/IB 与体制内教师的教案生成系统：**老师出骨架，AI 填肉**。

## 现在包含

- Next.js (App Router) + TypeScript + Tailwind 项目骨架
- 认证、课程、学情、素材、教案、导出 API 路由结构
- 三种模式 prompt 与 Agent 编排模块（Writer / Evaluator / Style Analyzer）
- 教案新建 5 步流程页面骨架 + 审阅页组件
- Supabase 数据模型 migration（含 pgvector）

## 目录

```text
src/
  app/
  components/
  lib/
  hooks/
  stores/
  types/
supabase/migrations/
```

## 本地运行

```bash
npm install
cp .env.example .env.local
npm run dev
```

## 关键环境变量

- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- RAGFLOW_BASE_URL
- RAGFLOW_API_KEY
- ANTHROPIC_API_KEY
- OPENAI_API_KEY

## 说明

当前仓库是按你给的开发指南构建的 **可落地工程骨架**，便于直接进入 Phase 1 开发。
