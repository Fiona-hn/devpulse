import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ArticleCard, {
  type Article,
  type ArticleTone,
} from "../ArticleCard";

const baseArticle: Article = {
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
};

// ArticleCard 是纯展示组件，没有点击、输入等交互，因此不包含交互测试。
describe("ArticleCard", () => {
  // 正常渲染：完整数据下展示标题、摘要、分类和阅读时长
  it("should render the article title, excerpt, category and read time", () => {
    render(<ArticleCard article={baseArticle} />);

    expect(
      screen.getByRole("heading", { level: 3, name: baseArticle.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(baseArticle.excerpt)).toBeInTheDocument();
    expect(screen.getByText(baseArticle.category)).toBeInTheDocument();
    expect(screen.getByText(baseArticle.readTime)).toBeInTheDocument();
  });

  // 正常渲染：作者区域展示姓名、角色、日期和头像缩写
  it("should render author details and initials", () => {
    render(<ArticleCard article={baseArticle} />);

    expect(screen.getByText(baseArticle.author)).toBeInTheDocument();
    expect(
      screen.getByText(`${baseArticle.authorRole} · ${baseArticle.date}`),
    ).toBeInTheDocument();
    expect(screen.getByText(baseArticle.initials)).toBeInTheDocument();
  });

  // 语义结构：整个卡片应渲染为 article 元素
  it("should render a semantic article element", () => {
    render(<ArticleCard article={baseArticle} />);

    expect(screen.getByRole("article")).toBeInTheDocument();
  });

  // 边界情况：摘要为空字符串时仍能正常渲染卡片
  it("should handle an empty excerpt gracefully", () => {
    const { container } = render(
      <ArticleCard article={{ ...baseArticle, excerpt: "" }} />,
    );

    expect(
      screen.getByRole("heading", { level: 3, name: baseArticle.title }),
    ).toBeInTheDocument();

    const excerpt = container.querySelector("article > p");
    expect(excerpt).not.toBeNull();
    expect(excerpt?.textContent).toBe("");
  });

  // 边界情况：超长标题和摘要不会被截断，也不会导致渲染失败
  it("should render very long title and excerpt without truncation", () => {
    const longTitle = `超长标题${"啊".repeat(300)}`;
    const longExcerpt = `超长摘要${"哈".repeat(500)}`;

    render(
      <ArticleCard
        article={{ ...baseArticle, title: longTitle, excerpt: longExcerpt }}
      />,
    );

    expect(
      screen.getByRole("heading", { level: 3, name: longTitle }),
    ).toBeInTheDocument();
    expect(screen.getByText(longExcerpt)).toBeInTheDocument();
  });

  // Props 变化：重新渲染后展示新文章内容，旧内容被移除
  it("should update content when article props change", () => {
    const { rerender } = render(<ArticleCard article={baseArticle} />);

    const nextArticle: Article = {
      ...baseArticle,
      title: "别再把 useEffect 当作万能胶水",
      author: "周可",
      initials: "ZK",
    };

    rerender(<ArticleCard article={nextArticle} />);

    expect(
      screen.getByRole("heading", { level: 3, name: nextArticle.title }),
    ).toBeInTheDocument();
    expect(screen.queryByText(baseArticle.title)).not.toBeInTheDocument();
    expect(screen.getByText(nextArticle.author)).toBeInTheDocument();
    expect(screen.queryByText(baseArticle.author)).not.toBeInTheDocument();
  });

  // Props 变化：五种色调都应正常渲染
  const tones: ArticleTone[] = ["lime", "ember", "sky", "lilac", "mint"];

  it.each(tones)("should render with the %s tone", (tone) => {
    render(<ArticleCard article={{ ...baseArticle, tone }} />);

    expect(
      screen.getByRole("heading", { level: 3, name: baseArticle.title }),
    ).toBeInTheDocument();
    expect(screen.getByText(baseArticle.category)).toBeInTheDocument();
  });
});
