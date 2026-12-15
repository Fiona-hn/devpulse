# DevPulse

面向开发者的技术博客平台，聚焦前端、后端、AI 与工程实践。

## 技术栈

- Next.js 14（App Router）
- TypeScript（strict 模式）
- Tailwind CSS
- ESLint

## 本地开发

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看首页。

## 常用命令

```bash
npm run dev    # 启动开发服务器
npm run build  # 生产构建
npm run start  # 启动生产服务器
npm run lint   # 代码检查
```

## 目录结构

```text
src/
├── app/                 # 路由与页面
│   ├── globals.css      # 全局样式与 Tailwind 指令
│   ├── layout.tsx       # 根布局（导航栏 / 页脚）
│   └── page.tsx         # 首页
└── components/          # 可复用组件
    ├── ArticleCard.tsx
    ├── FeaturedArticle.tsx
    ├── Footer.tsx
    ├── Navbar.tsx
    ├── PulseIcon.tsx
    └── Sidebar.tsx
```
