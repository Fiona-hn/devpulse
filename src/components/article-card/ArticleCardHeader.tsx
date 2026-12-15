import { getArticleTone } from "@/components/article-card/article-tone";
import type { ArticleTone } from "@/types/article";

type ArticleCardHeaderProps = {
  category: string;
  readTime: string;
  tone: ArticleTone;
};

export function ArticleCardHeader({
  category,
  readTime,
  tone,
}: ArticleCardHeaderProps) {
  const toneStyle = getArticleTone(tone);

  return (
    <div className="flex items-center justify-between gap-4">
      <span className="inline-flex items-center gap-2 rounded-full bg-ink/[0.04] px-3 py-1.5 text-xs font-medium text-ink/70">
        <span
          className={`size-1.5 rounded-full ${toneStyle.dot}`}
          aria-hidden="true"
        />
        {category}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
        {readTime}
      </span>
    </div>
  );
}
