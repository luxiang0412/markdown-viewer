# MD2PDF - Claude Code 项目指南

## 项目结构
- `apps/web` - Vite + React 前端
- `apps/api` - Fastify + Playwright 后端
- `packages/shared` - 共享类型和 schemas
- `packages/renderer` - Markdown 渲染器

## 常用命令
- `pnpm install` - 安装依赖
- `pnpm dev` - 启动开发服务器
- `pnpm build` - 构建项目
- `pnpm build:packages` - 仅构建共享包

## 开发注意事项
- 修改 shared/renderer 后需重新构建: `pnpm build:packages`
- 前端代理 /api 到 localhost:3001
- PDF 导出需要 Playwright Chromium

## 技术栈
- TypeScript, React 18, Vite
- Fastify, Playwright
- markdown-it, shiki, mermaid
- Zustand, Zod
