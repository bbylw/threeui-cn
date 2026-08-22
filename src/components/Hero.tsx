import { useEffect, useRef, type ReactNode } from "react";
import { useReveal, useCountUp } from "../hooks/useReveal";

function Stat({
  value,
  label,
  suffix,
}: {
  value: number;
  label: string;
  suffix?: string;
}) {
  const countRef = useCountUp(value);
  return (
    <div className="flex items-baseline gap-3 py-4 border-t border-edge">
      <span ref={countRef} className="display-number text-3xl sm:text-4xl text-ink">
        0
      </span>
      {suffix && (
        <span className="text-accent display-number text-3xl sm:text-4xl">
          {suffix}
        </span>
      )}
      <span className="tag ml-auto">{label}</span>
    </div>
  );
}

export function Hero({ children }: { children?: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const revealRef = useReveal<HTMLDivElement>();
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const w = rect.width || 1;
        const h = rect.height || 1;
        el.style.setProperty("--cx", `${Math.max(0, Math.min(100, ((e.clientX - rect.left) / w) * 100))}%`);
        el.style.setProperty("--cy", `${Math.max(0, Math.min(100, ((e.clientY - rect.top) / h) * 100))}%`);
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full overflow-hidden noise-overlay"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at var(--cx, 50%) var(--cy, 50%), rgba(217,119,87,0.06), transparent 60%)",
      }}
    >
      {/* ThreeUI AtTheHorizon 着色器背景 */}
      <div className="absolute inset-0 z-0 opacity-90 isolate">
        {children}
      </div>

      {/* 渐变叠加 — 确保前景文字可读 */}
      <div className="absolute inset-0 bg-gradient-to-b from-canvas/80 via-canvas/60 to-canvas pointer-events-none z-[2]"></div>

      {/* 建筑网格背景 */}
      <div className="absolute inset-0 arch-grid opacity-40 pointer-events-none z-[3]"></div>

      <div className="absolute inset-0 pointer-events-none z-[4]" aria-hidden="true">
        {/* 大型装饰数字 */}
        <div className="absolute top-[18%] right-[4%] hidden lg:block">
          <span
            className="font-display font-bold text-[280px] leading-none text-edge select-none"
            style={{ opacity: 0.12 }}
          >
            50
          </span>
        </div>
        {/* 角标 */}
        <div className="absolute bottom-8 left-5 sm:left-8 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-pulse breathe-dot" />
          <span className="tag">v0.3.0 · MIT · 开源</span>
        </div>
        {/* 右下角坐标 */}
        <div className="absolute bottom-8 right-5 sm:right-8 hidden sm:block">
          <span className="tag font-mono">N31.2° E121.5°</span>
        </div>
      </div>

      <div
        ref={revealRef}
        className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 pt-32 pb-16 min-h-[100dvh] flex flex-col"
      >
        {/* 顶部标签行 */}
        <div className="flex items-start justify-between mb-8 reveal">
          <div className="flex items-center gap-3">
            <span className="tag text-accent">/ 组件库</span>
            <span className="h-px w-12 bg-edge" />
            <span className="tag">Community Edition</span>
          </div>
          <div className="hidden sm:block text-right">
            <span className="tag">00 — 序言</span>
          </div>
        </div>

        {/* 主标题 */}
        <div className="flex-1 flex flex-col justify-center max-w-[900px]">
          <h1 className="font-display font-bold tracking-tighter text-ink text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.9] mb-6">
            <span className="block reveal" style={{ transitionDelay: "0.1s" }}>
              为开发者
            </span>
            <span
              className="block reveal text-accent"
              style={{ transitionDelay: "0.25s" }}
            >
              而生的组件库
            </span>
          </h1>

          <p
            className="reveal text-ink-muted text-lg sm:text-xl leading-relaxed max-w-[52ch] mb-10"
            style={{ transitionDelay: "0.4s" }}
          >
            ThreeUI Community 是 ThreeUI 的开源、免登录版本。50 个父组件、141 条免费变体、
            完整源码 — 与主项目相同的外壳、导航、搜索、主题与渲染器，只是不含 Pro 与 Beta。
          </p>

          {/* CTA */}
          <div
            className="reveal flex flex-col sm:flex-row items-start gap-3 mb-16"
            style={{ transitionDelay: "0.55s" }}
          >
            <a
              href="#install"
              className="magnetic-btn group flex items-center gap-3 px-6 py-3.5 bg-accent text-canvas font-mono text-sm font-medium rounded-md hover:bg-accent-soft transition-colors"
            >
              快速开始
              <span className="inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="https://github.com/MengTo/threeui"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-btn flex items-center gap-3 px-6 py-3.5 border border-edge-light text-ink font-mono text-sm rounded-md hover:border-accent hover:text-accent transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 5.536 4.042 10.097 9.355 10.946.686.125.935-.298.935-.662 0-.327-.012-1.194-.018-2.345-3.802.828-4.604-1.835-4.604-1.835-.622-1.584-1.519-2.006-1.519-2.006-1.241-.852.094-.835.094-.835 1.373.097 2.096 1.415 2.096 1.415 1.22 2.096 3.2 1.491 3.981 1.14.124-.891.478-1.491.869-1.835-3.03-.345-6.218-1.516-6.218-6.74 0-1.49.532-2.708 1.405-3.666-.141-.345-.61-1.737.134-3.623 0 0 1.146-.368 3.758 1.4a13.063 13.063 0 013.437-.463c1.167.013 2.345.157 3.437.463 2.611-1.768 3.756-1.4 3.756-1.4.745 1.886.276 3.278.135 3.623.88.958 1.403 2.176 1.403 3.666 0 5.234-3.193 6.392-6.234 6.731.489.422.927 1.256.927 2.531 0 1.827-.016 3.299-.016 3.749 0 .367.246.794.94.659C19.961 22.111 24 17.549 24 12.017 24 6.484 19.522 2 12 2z" />
              </svg>
              查看源码
            </a>
          </div>

          {/* 统计数据 */}
          <div
            className="reveal grid grid-cols-2 sm:grid-cols-4 gap-x-8 max-w-[700px]"
            style={{ transitionDelay: "0.7s" }}
          >
            <Stat value={50} label="父组件" />
            <Stat value={111} label="路由" />
            <Stat value={141} label="变体" suffix="+" />
            <Stat value={164} label="浏览" />
          </div>
        </div>

        {/* 底部滚动指示 */}
        <div className="reveal flex items-center gap-3 mt-12" style={{ transitionDelay: "0.9s" }}>
          <span className="tag">向下滚动</span>
          <div className="h-px w-16 bg-edge-light relative overflow-hidden">
            <div className="scroll-indicator absolute h-full bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
