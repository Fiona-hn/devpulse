import type { ArticleTone } from "@/types/article";

type ToneStyle = {
  dot: string;
  avatar: string;
};

const toneStyles: Record<ArticleTone, ToneStyle> = {
  lime: {
    dot: "bg-pulse",
    avatar: "bg-pulse text-inverse",
  },
  ember: {
    dot: "bg-ember",
    avatar: "bg-ember text-inverse",
  },
  sky: {
    dot: "bg-sky",
    avatar: "bg-sky text-inverse",
  },
  lilac: {
    dot: "bg-lilac",
    avatar: "bg-lilac text-inverse",
  },
  mint: {
    dot: "bg-mint",
    avatar: "bg-mint text-inverse",
  },
};

export function getArticleTone(tone: ArticleTone): ToneStyle {
  return toneStyles[tone];
}
