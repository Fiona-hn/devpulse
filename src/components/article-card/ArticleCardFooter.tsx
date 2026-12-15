import { getArticleTone } from "@/components/article-card/article-tone";
import type { ArticleTone } from "@/types/article";

type ArticleCardFooterProps = {
  author: string;
  authorRole: string;
  initials: string;
  date: string;
  tone: ArticleTone;
};

export function ArticleCardFooter({
  author,
  authorRole,
  initials,
  date,
  tone,
}: ArticleCardFooterProps) {
  const toneStyle = getArticleTone(tone);

  return (
    <div className="mt-auto pt-7">
      <div className="flex items-center gap-3 border-t border-ink/10 pt-5">
        <span
          className={`grid size-9 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${toneStyle.avatar}`}
          aria-hidden="true"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium">{author}</p>
          <p className="mt-0.5 truncate font-mono text-[10px] text-muted">
            {authorRole} · {date}
          </p>
        </div>
        <span
          aria-hidden="true"
          className="ml-auto grid size-8 shrink-0 place-items-center rounded-full border border-ink/10 text-sm text-muted transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
        >
          ↗
        </span>
      </div>
    </div>
  );
}
