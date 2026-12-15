import Link from "next/link";

const trending = [
  { title: "为什么你的 Zustand store 越来越难维护", category: "前端" },
  { title: "PostgreSQL 索引的代价，比你想的更贵", category: "数据库" },
  { title: "一次线上事故：被忽略的时钟漂移", category: "SRE" },
  { title: "重读《设计数据密集型应用》", category: "读书笔记" },
];

const topics = [
  "React Server Components",
  "TypeScript",
  "Rust",
  "AI Agent",
  "系统设计",
  "性能优化",
];

export default function Sidebar() {
  return (
    <aside className="space-y-6 lg:sticky lg:top-[92px]" aria-label="侧边栏">
      <section className="rounded-3xl border border-ink/10 bg-surface p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold tracking-[-0.01em]">本周热读</h2>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            Top 04
          </span>
        </div>

        <ol className="mt-3">
          {trending.map((item, index) => (
            <li
              key={item.title}
              className="border-b border-ink/10 py-4 last:border-b-0 last:pb-0"
            >
              <div className="flex gap-4">
                <span className="pt-0.5 font-mono text-[11px] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-sm font-medium leading-6 tracking-[-0.01em]">
                    {item.title}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                    {item.category}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        id="topics"
        className="scroll-mt-24 rounded-3xl border border-ink/10 bg-surface/60 p-6"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold">热门专题</h2>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
            Explore
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {topics.map((topic) => (
            <Link
              key={topic}
              href="/#articles"
              className="rounded-full border border-ink/10 bg-surface px-3 py-1.5 text-[11px] font-medium text-ink/70 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              {topic}
            </Link>
          ))}
        </div>
      </section>

      <section
        id="newsletter"
        className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-inverse-foreground/10 bg-inverse p-6 text-inverse-foreground"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full bg-pulse/20 blur-3xl"
        />

        <div className="relative">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-pulse">
            Weekly pulse
          </span>
          <h2 className="mt-3 text-lg font-semibold leading-snug tracking-[-0.02em]">
            每周一封，
            <br />
            技术人的精神补给。
          </h2>
          <p className="mt-2 text-xs leading-6 text-inverse-foreground/60">
            精选深度文章与行业信号，只发有价值的内容。
          </p>

          <form action="#newsletter" className="mt-5 space-y-2">
            <label htmlFor="newsletter-email" className="sr-only">
              邮箱地址
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="h-11 w-full rounded-xl border border-inverse-foreground/15 bg-inverse-foreground/10 px-3.5 text-sm text-inverse-foreground outline-none transition placeholder:text-inverse-foreground/45 focus:border-pulse focus:ring-2 focus:ring-pulse/20"
            />
            <button
              type="submit"
              className="h-11 w-full rounded-xl bg-pulse text-sm font-semibold text-inverse transition-colors hover:bg-inverse-foreground"
            >
              订阅 DevPulse
            </button>
          </form>

          <p className="mt-3 text-center font-mono text-[9px] tracking-[0.1em] text-inverse-foreground/50">
            每周四发送 · 随时退订
          </p>
        </div>
      </section>
    </aside>
  );
}
