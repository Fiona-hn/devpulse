import Link from "next/link";

import PulseIcon from "@/components/PulseIcon";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { label: "文章", href: "/#articles" },
  { label: "专题", href: "/#topics" },
  { label: "关于", href: "/#about" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center gap-8 px-5 sm:px-8">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="DevPulse 首页"
        >
          <span className="grid size-9 place-items-center rounded-xl bg-inverse text-pulse transition-transform duration-300 group-hover:-rotate-6">
            <PulseIcon className="size-5" />
          </span>
          <span className="text-[19px] font-semibold tracking-[-0.04em]">
            DevPulse
          </span>
        </Link>

        <nav
          className="hidden items-center gap-6 text-sm md:flex"
          aria-label="主导航"
        >
          <Link href="/" aria-current="page" className="font-medium text-ink">
            首页
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            aria-label="搜索文章"
            className="hidden size-9 place-items-center rounded-full border border-ink/10 bg-surface/40 text-muted transition-colors hover:border-ink/30 hover:text-ink sm:grid"
          >
            <svg
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="11"
                cy="11"
                r="6.5"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="m16 16 4 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <Link
            href="/#newsletter"
            className="group inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
          >
            订阅周刊
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
