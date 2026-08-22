import { type ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

export function Footer({ children }: { children?: ReactNode }) {
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <footer
      ref={revealRef}
      className="relative pt-24 pb-12 noise-overlay border-t border-edge"
    >
      <div className="absolute inset-0 arch-grid opacity-20 pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* ThreeUI NewsletterFooterSection 组件 */}
        {children}

        {/* CTA — 大幅排版 */}
        <div className="reveal py-16 sm:py-24 text-center border-t border-edge">
          <div className="tag mb-6">准备好开始了吗？</div>
          <h2 className="font-display font-bold tracking-tighter text-ink text-[clamp(2.5rem,7vw,5rem)] leading-[0.9] mb-8">
            构建下一个
            <br />
            <span className="text-accent">精美界面</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://threeui.com"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-btn inline-flex items-center gap-2 px-8 py-4 bg-accent text-canvas font-mono text-sm font-medium rounded-md hover:bg-accent-soft transition-colors"
            >
              浏览 ThreeUI
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="https://github.com/MengTo/threeui"
              target="_blank"
              rel="noopener noreferrer"
              className="magnetic-btn inline-flex items-center gap-2 px-8 py-4 border border-edge-light text-ink font-mono text-sm rounded-md hover:border-accent hover:text-accent transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 5.536 4.042 10.097 9.355 10.946.686.125.935-.298.935-.662 0-.327-.012-1.194-.018-2.345-3.802.828-4.604-1.835-4.604-1.835-.622-1.584-1.519-2.006-1.519-2.006-1.241-.852.094-.835.094-.835 1.373.097 2.096 1.415 2.096 1.415 1.22 2.096 3.2 1.491 3.981 1.14.124-.891.478-1.491.869-1.835-3.03-.345-6.218-1.516-6.218-6.74 0-1.49.532-2.708 1.405-3.666-.141-.345-.61-1.737.134-3.623 0 0 1.146-.368 3.758 1.4a13.063 13.063 0 013.437-.463c1.167.013 2.345.157 3.437.463 2.611-1.768 3.756-1.4 3.756-1.4.745 1.886.276 3.278.135 3.623.88.958 1.403 2.176 1.403 3.666 0 5.234-3.193 6.392-6.234 6.731.489.422.927 1.256.927 2.531 0 1.827-.016 3.299-.016 3.749 0 .367.246.794.94.659C19.961 22.111 24 17.549 24 12.017 24 6.484 19.522 2 12 2z" />
              </svg>
              GitHub 源码
            </a>
          </div>
        </div>

        {/* 跑马灯 */}
        <div className="reveal py-8 overflow-hidden border-b border-edge" aria-hidden="true">
          <div className="marquee-track">
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex items-center gap-8 flex-shrink-0 pr-8">
                {[
                  "AtTheHorizon", "GradientCta", "ThreeUIIntro", "ParticleWordmark",
                  "EditorialIntroSection", "NewsletterFooterSection", "FloatingDotsCta",
                  "PlasmaButton", "TactileButton", "LaunchButton", "SparkBadge",
                  "ExpanseField", "VoidField", "TopologyField",
                ].map((name, i) => (
                  <div key={`${dup}-${i}`} className="flex items-center gap-8 flex-shrink-0">
                    <span className="font-display font-bold text-2xl sm:text-3xl text-ink-faint hover:text-accent transition-colors tracking-tight whitespace-nowrap font-mono">
                      {name}
                    </span>
                    <span className="text-edge-light text-xl">/</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 链接列 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 32 32" className="w-7 h-7 text-accent">
                <path d="M4 6 L16 2 L28 6 L16 10 Z" fill="currentColor" opacity="0.9" />
                <path d="M4 6 L4 14 L16 18 L16 10 Z" fill="currentColor" opacity="0.6" />
                <path d="M28 6 L28 14 L16 18 L16 10 Z" fill="currentColor" opacity="0.4" />
              </svg>
              <span className="font-display font-semibold text-ink text-sm tracking-tight">
                ThreeUI
              </span>
              <span className="tag text-accent">Community</span>
            </div>
            <p className="text-[13px] text-ink-muted leading-relaxed max-w-[35ch]">
              ThreeUI 的开源、免登录版本，包含完整的 Community 实现源码。MIT 许可。
            </p>
          </div>

          <div>
            <h4 className="tag mb-4">产品</h4>
            <ul className="space-y-2.5">
              {[
                { l: "浏览 ThreeUI", h: "https://threeui.com" },
                { l: "获取 Pro", h: "https://threeui.com/pricing" },
                { l: "组件库", h: "#components" },
                { l: "核心特性", h: "#features" },
              ].map((i) => (
                <li key={i.l}>
                  <a
                    href={i.h}
                    target={i.h.startsWith("#") ? undefined : "_blank"}
                    rel={i.h.startsWith("#") ? undefined : "noopener noreferrer"}
                    className="link-underline text-[13px] text-ink-muted hover:text-ink transition-colors"
                  >
                    {i.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="tag mb-4">开发者</h4>
            <ul className="space-y-2.5">
              {[
                { l: "快速开始", h: "#install" },
                { l: "同步机制", h: "#sync" },
                { l: "GitHub 源码", h: "https://github.com/MengTo/threeui" },
                { l: "npm 包", h: "https://www.npmjs.com/package/@designcodeio/threeui" },
              ].map((i) => (
                <li key={i.l}>
                  <a
                    href={i.h}
                    target={i.h.startsWith("#") ? undefined : "_blank"}
                    rel={i.h.startsWith("#") ? undefined : "noopener noreferrer"}
                    className="link-underline text-[13px] text-ink-muted hover:text-ink transition-colors"
                  >
                    {i.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="tag mb-4">许可证</h4>
            <ul className="space-y-2.5">
              <li className="text-[13px] text-ink-muted">MIT（应用代码）</li>
              <li className="text-[13px] text-ink-muted">SIL OFL 1.1（字体）</li>
              <li className="text-[13px] text-ink-muted">MIT（Three.js 运行时）</li>
            </ul>
          </div>
        </div>

        {/* 底部条 */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-edge">
          <p className="font-mono text-[12px] text-ink-faint">
            © {new Date().getFullYear()} ThreeUI Community — MIT Licensed
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/MengTo/threeui"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-faint hover:text-accent transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 5.536 4.042 10.097 9.355 10.946.686.125.935-.298.935-.662 0-.327-.012-1.194-.018-2.345-3.802.828-4.604-1.835-4.604-1.835-.622-1.584-1.519-2.006-1.519-2.006-1.241-.852.094-.835.094-.835 1.373.097 2.096 1.415 2.096 1.415 1.22 2.096 3.2 1.491 3.981 1.14.124-.891.478-1.491.869-1.835-3.03-.345-6.218-1.516-6.218-6.74 0-1.49.532-2.708 1.405-3.666-.141-.345-.61-1.737.134-3.623 0 0 1.146-.368 3.758 1.4a13.063 13.063 0 013.437-.463c1.167.013 2.345.157 3.437.463 2.611-1.768 3.756-1.4 3.756-1.4.745 1.886.276 3.278.135 3.623.88.958 1.403 2.176 1.403 3.666 0 5.234-3.193 6.392-6.234 6.731.489.422.927 1.256.927 2.531 0 1.827-.016 3.299-.016 3.749 0 .367.246.794.94.659C19.961 22.111 24 17.549 24 12.017 24 6.484 19.522 2 12 2z" />
              </svg>
            </a>
            <a
              href="https://threeui.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-faint hover:text-accent transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
