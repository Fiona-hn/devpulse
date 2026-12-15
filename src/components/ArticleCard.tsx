import { ArticleCardFooter } from "@/components/article-card/ArticleCardFooter";
import { ArticleCardHeader } from "@/components/article-card/ArticleCardHeader";
import type { Article } from "@/types/article";

export type { Article, ArticleTone } from "@/types/article";

type ArticleCardProps = {
  article: Article;
};

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group flex flex-col rounded-3xl border border-ink/10 bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-card">
      <ArticleCardHeader
        category={article.category}
        readTime={article.readTime}
        tone={article.tone}
      />
      <h3 className="mt-6 text-xl font-semibold leading-[1.35] tracking-[-0.035em]">
        {article.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-muted">{article.excerpt}</p>
      <ArticleCardFooter
        author={article.author}
        authorRole={article.authorRole}
        initials={article.initials}
        date={article.date}
        tone={article.tone}
      />
    </article>
  );
}
