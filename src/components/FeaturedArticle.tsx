import type { Article } from "@/components/ArticleCard";

type FeaturedArticleProps = {
  article: Article;
};

export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <article className="group relative isolate overflow-hidden rounded-[28px] bg-inverse p-7 text-inverse-foreground shadow-[0_36px_80px_-48px_rgba(0,0,0,0.9)] sm:col-span-2 sm:p-9 lg:p-10">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_18%,rgba(217,249,94,0.17),transparent_42%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-16 -top-20 -z-10 size-72 rounded-full border border-inverse-foreground/[0.06]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-2 -top-6 -z-10 size-44 rounded-full border border-inverse-foreground/[0.06]"
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-pulse px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-inverse">
              本期主推
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-inverse-foreground/60">
              {article.category} / {article.readTime}
            </span>
          </div>

          <h2 className="mt-6 max-w-2xl text-3xl font-semibold leading-[1.15] tracking-[-0.045em] sm:text-[2.6rem]">
            {article.title}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-inverse-foreground/65">
            {article.excerpt}
          </p>

          <div className="mt-8 flex items-center gap-3 border-t border-inverse-foreground/10 pt-5">
            <span
              className="grid size-9 shrink-0 place-items-center rounded-full bg-pulse text-[11px] font-semibold text-inverse"
              aria-hidden="true"
            >
              {article.initials}
            </span>
            <div>
              <p className="text-xs font-medium">{article.author}</p>
              <p className="mt-0.5 font-mono text-[10px] text-inverse-foreground/55">
                {article.authorRole} · {article.date}
              </p>
            </div>
            <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.12em] text-inverse-foreground/50 sm:block">
              Read the story ↗
            </span>
          </div>
        </div>

        <div className="relative hidden lg:block" aria-hidden="true">
          <div className="absolute -inset-4 rounded-[26px] bg-pulse/5 blur-xl" />
          <div className="relative rotate-2 rounded-2xl border border-inverse-foreground/10 bg-inverse-foreground/[0.045] p-4 shadow-2xl transition-transform duration-500 group-hover:rotate-0">
            <div className="flex items-center gap-1.5 border-b border-inverse-foreground/10 pb-3">
              <span className="size-1.5 rounded-full bg-inverse-foreground/25" />
              <span className="size-1.5 rounded-full bg-inverse-foreground/25" />
              <span className="size-1.5 rounded-full bg-inverse-foreground/25" />
              <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.14em] text-inverse-foreground/40">
                render.ts
              </span>
            </div>

            <div className="mt-4 space-y-2 font-mono text-[11px] leading-5 text-inverse-foreground/55">
              <p>
                <span className="text-inverse-foreground/30">01</span>{" "}
                <span className="text-pulse">const</span> journey ={" "}
                <span className="text-sky">await</span> render()
              </p>
              <p>
                <span className="text-inverse-foreground/30">02</span> request →
                router
              </p>
              <p>
                <span className="text-inverse-foreground/30">03</span> cache →{" "}
                <span className="text-pulse">stream</span>
              </p>
              <p>
                <span className="text-inverse-foreground/30">04</span> html →
                browser
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-inverse-foreground/10 pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-inverse-foreground/40">
              <span>Rendering path</span>
              <span className="text-pulse">● 42ms</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
