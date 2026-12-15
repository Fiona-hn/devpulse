export type ArticleTone = "lime" | "ember" | "sky" | "lilac" | "mint";

export type Article = {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  initials: string;
  date: string;
  readTime: string;
  tone: ArticleTone;
};
