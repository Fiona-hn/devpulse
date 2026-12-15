import Link from "next/link";

import PulseIcon from "@/components/PulseIcon";

const footerLinks = [
  {
    title: "探索",
    links: [
      { label: "最新文章", href: "/#articles" },
      { label: "热门专题", href: "/#topics" },
      { label: "订阅周刊", href: "/#newsletter" },
    ],
  },
  {
    title: "更多",
    links: [
      { label: "关于我们", href: "/#about" },
      { label: "成为作者", href: "mailto:hello@devpulse.dev" },
      { label: "RSS 订阅", href: "/#newsletter" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      id="about"
      className="scroll-mt-24 border-t border-ink/10 bg-surface-subtle"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-start">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5"
              aria-label="DevPulse 首页"
            >
              <span className="grid size-8 place-items-center rounded-[10px] bg-inverse text-pulse">
                <PulseIcon className="size-[18px]" />
              </span>
              <span className="text-lg font-semibold tracking-[-0.04em]">
                DevPulse
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">
              DevPulse 是一个独立技术博客，记录工程实践、架构思考与工具背后的原理。不追逐热点，只追踪真正有价值的技术信号。
            </p>
            <a
              href="mailto:hello@devpulse.dev"
              className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] text-ink/70 transition-colors hover:text-ink"
            >
              hello@devpulse.dev
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {footerLinks.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink/65 transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-ink/10 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 DevPulse. All rights reserved.</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em]">
            Ideas travel at the speed of code.
          </p>
        </div>
      </div>
    </footer>
  );
}
