import { useEffect, useRef, useState } from "react";

const links = [
  { label: "特性", href: "#features" },
  { label: "组件", href: "#components" },
  { label: "安装", href: "#install" },
  { label: "同步", href: "#sync" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const rafRef = useRef(0);

  useEffect(() => {
    const update = () => {
      rafRef.current = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setScrolled(y > 40);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };

    const schedule = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* 顶部进度条 — 真实滚动进度，scaleX 避免触发布局 */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-edge">
        <div
          className="h-full w-full bg-accent origin-left"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <nav
        className={`fixed top-[3px] left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "liquid-glass border-b border-edge/50"
            : "bg-transparent border-b border-transparent"
        }`}
        style={{ transitionTimingFunction: "var(--ease-smooth)" }}
        aria-label="主导航"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="flex h-14 items-center justify-between">
            {/* Logo — 非对称：图标 + 品牌名 + 状态标签 */}
            <a href="#top" className="flex items-center gap-3 group">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <svg viewBox="0 0 32 32" className="w-8 h-8 text-accent" aria-hidden="true">
                  <path
                    d="M4 6 L16 2 L28 6 L16 10 Z"
                    fill="currentColor"
                    opacity="0.9"
                  />
                  <path
                    d="M4 6 L4 14 L16 18 L16 10 Z"
                    fill="currentColor"
                    opacity="0.6"
                  />
                  <path
                    d="M28 6 L28 14 L16 18 L16 10 Z"
                    fill="currentColor"
                    opacity="0.4"
                  />
                  <path
                    d="M4 16 L16 20 L28 16"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <path
                    d="M4 22 L16 26 L28 22"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    fill="none"
                    opacity="0.5"
                  />
                </svg>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display font-semibold text-ink text-[15px] tracking-tight">
                  ThreeUI
                </span>
                <span className="tag text-accent">Community</span>
              </div>
            </a>

            {/* 桌面导航 — mono 字体 */}
            <div className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="link-underline font-mono text-[13px] text-ink-muted hover:text-ink transition-colors px-3 py-2"
                >
                  {l.label}
                </a>
              ))}
            </div>

            {/* 右侧操作 */}
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/MengTo/threeui"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex magnetic-btn items-center gap-2 px-3 py-2 rounded-md border border-edge text-ink-muted hover:text-ink hover:border-edge-light transition-colors font-mono text-[13px]"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 5.536 4.042 10.097 9.355 10.946.686.125.935-.298.935-.662 0-.327-.012-1.194-.018-2.345-3.802.828-4.604-1.835-4.604-1.835-.622-1.584-1.519-2.006-1.519-2.006-1.241-.852.094-.835.094-.835 1.373.097 2.096 1.415 2.096 1.415 1.22 2.096 3.2 1.491 3.981 1.14.124-.891.478-1.491.869-1.835-3.03-.345-6.218-1.516-6.218-6.74 0-1.49.532-2.708 1.405-3.666-.141-.345-.61-1.737.134-3.623 0 0 1.146-.368 3.758 1.4a13.063 13.063 0 013.437-.463c1.167.013 2.345.157 3.437.463 2.611-1.768 3.756-1.4 3.756-1.4.745 1.886.276 3.278.135 3.623.88.958 1.403 2.176 1.403 3.666 0 5.234-3.193 6.392-6.234 6.731.489.422.927 1.256.927 2.531 0 1.827-.016 3.299-.016 3.749 0 .367.246.794.94.659C19.961 22.111 24 17.549 24 12.017 24 6.484 19.522 2 12 2z" />
                </svg>
                GitHub
              </a>
              <a
                href="https://threeui.com/pricing"
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic-btn hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-accent text-canvas font-mono text-[13px] font-medium hover:bg-accent-soft transition-colors"
              >
                获取 Pro →
              </a>

              {/* 移动端汉堡 */}
              <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "关闭菜单" : "打开菜单"}
                className="md:hidden flex flex-col gap-1.5 p-2"
              >
                <span
                  className={`block w-5 h-px bg-ink transition-all duration-300 ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-px bg-ink transition-all duration-300 ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`block w-5 h-px bg-ink transition-all duration-300 ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* 移动端展开 — 关闭时不可见，键盘 Tab 不会落入收起面板 */}
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            open ? "max-h-96 visible" : "max-h-0 invisible"
          }`}
          style={{
            transitionProperty: "max-height, visibility",
            transitionTimingFunction: "var(--ease-smooth)",
          }}
        >
          <div className="px-5 pb-4 pt-2 space-y-1 border-t border-edge/50">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                tabIndex={open ? undefined : -1}
                className="block py-2.5 font-mono text-sm text-ink-muted hover:text-ink transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="https://github.com/MengTo/threeui"
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? undefined : -1}
              className="block py-2.5 font-mono text-sm text-ink-muted hover:text-ink transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://threeui.com/pricing"
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? undefined : -1}
              className="block py-2.5 mt-2 text-center rounded-md bg-accent text-canvas font-mono text-sm font-medium"
            >
              获取 Pro →
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
