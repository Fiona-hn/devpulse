import ArticleCard, { type Article } from "@/components/ArticleCard";
import FeaturedArticle from "@/components/FeaturedArticle";
import Sidebar from "@/components/Sidebar";

const featuredArticle: Article = {
  title: "从请求到像素：一次 SSR 渲染的完整旅程",
  excerpt:
    "当用户按下回车，服务端到浏览器之间发生了什么？我们跟随一次真实请求，穿过缓存、路由、流式渲染与 hydration，看看现代 Web 框架替你做了哪些决定。",
  category: "深度解析",
  author: "林墨",
  authorRole: "前端架构师",
  initials: "LM",
  date: "12 月 12 日",
  readTime: "12 分钟",
  tone: "lime",
};

const articles: Article[] = [
  {
    title: "Rust 所有权模型，到底解决了什么问题？",
    excerpt:
      "不靠 GC 也能保证内存安全？从借用检查器到生命周期，重新理解这套被误解最深的设计。",
    category: "后端",
    author: "陈屿",
    authorRole: "系统工程师",
    initials: "CY",
    date: "12 月 10 日",
    readTime: "9 分钟",
    tone: "ember",
  },
  {
    title: "别再把 useEffect 当作万能胶水",
    excerpt:
      "同步外部系统、处理派生状态、管理请求竞态——大多数 Effect 其实都有更优雅的归宿。",
    category: "前端",
    author: "周可",
    authorRole: "独立开发者",
    initials: "ZK",
    date: "12 月 8 日",
    readTime: "7 分钟",
    tone: "sky",
  },
  {
    title: "AI Agent 的上下文工程：从 Prompt 到 Memory",
    excerpt:
      "上下文窗口不是越大越好。如何为 Agent 设计一套可靠的信息分层、压缩与召回机制。",
    category: "AI",
    author: "苏黎",
    authorRole: "ML Engineer",
    initials: "SL",
    date: "12 月 6 日",
    readTime: "10 分钟",
    tone: "lilac",
  },
  {
    title: "我们如何把 CI 流水线从 40 分钟压到 6 分钟",
    excerpt:
      "一次彻底的构建链路体检：依赖缓存、任务编排、并行测试，以及那些看不见的等待。",
    category: "工程实践",
    author: "方程",
    authorRole: "基础设施负责人",
    initials: "FC",
    date: "12 月 4 日",
    readTime: "8 分钟",
    tone: "mint",
  },
];

const filters = ["全部", "前端", "后端", "AI", "工程实践"];

const stats = [
  { label: "活跃作者", value: "128+" },
  { label: "订阅读者", value: "24K+" },
  { label: "每周深度文章", value: "05" },
];

const signalHeights = [
  26, 42, 34, 55, 46, 68, 52, 80, 61, 92, 57, 74, 63, 88, 48, 98, 70, 84,
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10">
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-28 size-[420px] rounded-full bg-pulse/35 blur-[110px]"
        />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-surface/60 px-3 py-1.5 backdrop-blur-sm">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink opacity-30" />
                  <span className="relative inline-flex size-2 rounded-full bg-ink" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Independent developer journal
                </span>
              </div>

              <h1 className="mt-7 text-[clamp(2.35rem,6vw,5.2rem)] font-semibold leading-[1.02] tracking-[-0.055em] text-balance">
                <span className="block">
                  读懂技术的
                  <span className="relative inline-block whitespace-nowrap">
                    <span className="relative z-10 dark:bg-pulse dark:px-1 dark:text-inverse">
                      脉搏
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-[0.02em] z-0 h-[0.1em] -rotate-1 bg-pulse dark:hidden"
                    />
                  </span>
                  ，
                </span>
                <span className="block">写下开发者的思考。</span>
              </h1>

              <p className="mt-7 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
                DevPulse
                是面向开发者的独立技术博客。我们拆解复杂系统、追踪前沿工具，记录那些让代码变得更好的真实实践。
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#articles"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
                >
                  浏览最新文章
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-y-0.5"
                  >
                    ↓
                  </span>
                </a>
                <a
                  href="#about"
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 bg-surface/30 px-5 text-sm font-medium transition-colors hover:border-ink hover:bg-surface/80"
                >
                  关于 DevPulse
                  <span
                    aria-hidden="true"
                    className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              </div>

              <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-ink/10 pt-6 sm:mt-12">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-[11px] text-muted">{stat.label}</dt>
                    <dd className="mt-1 font-mono text-base font-semibold tracking-[-0.02em]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative hidden lg:block" aria-hidden="true">
              <div className="rounded-[28px] border border-inverse bg-pulse p-6 text-inverse shadow-[10px_10px_0_0_rgba(24,25,22,0.08)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em]">
                    Signal / 024
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em]">
                    <span className="size-1.5 animate-pulse rounded-full bg-inverse" />
                    Live
                  </span>
                </div>

                <div className="mt-8 flex h-28 items-end gap-1.5">
                  {signalHeights.map((height, index) => (
                    <span
                      key={index}
                      className={`flex-1 rounded-full ${
                        index === 11 || index === 15
                          ? "bg-inverse"
                          : "bg-inverse/25"
                      }`}
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                <div className="mt-7 flex items-end justify-between border-t border-inverse/20 pt-5">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-inverse/55">
                      Weekly issue
                    </p>
                    <p className="mt-1 text-2xl font-semibold tracking-[-0.04em]">
                      #024
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-inverse/55">
                      Next drop
                    </p>
                    <p className="mt-1 text-xs font-medium">周四 · 08:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="articles"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-8 sm:py-20"
      >
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
          <div>
            <div className="flex flex-col gap-6 border-b border-ink/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  Latest dispatches
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">
                  最新文章
                </h2>
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="文章分类"
              >
                {filters.map((filter, index) => (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={index === 0}
                    className={`rounded-full px-3.5 py-2 text-[11px] font-medium transition-colors ${
                      index === 0
                        ? "bg-ink text-paper"
                        : "bg-surface/50 text-muted hover:bg-surface hover:text-ink"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <FeaturedArticle article={featuredArticle} />
              {articles.map((article) => (
                <ArticleCard key={article.title} article={article} />
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                className="group inline-flex h-11 items-center gap-2 rounded-full border border-ink/15 bg-surface/40 px-5 text-sm font-medium transition-colors hover:border-ink hover:bg-surface"
              >
                加载更多文章
                <span
                  aria-hidden="true"
                  className="text-muted transition-transform group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </button>
            </div>
          </div>

          <Sidebar />
        </div>
      </section>
    </>
  );
}
