import { useEffect, useRef, useState } from "react";
import { useReveal } from "../hooks/useReveal";

const steps = [
  {
    title: "安装依赖",
    file: "terminal",
    lang: "bash",
    code: "npm install @designcodeio/threeui",
    desc: "从 npm 安装公开的 Community 组件库",
  },
  {
    title: "导入组件与样式",
    file: "Hero.tsx",
    lang: "tsx",
    code: `import { AtTheHorizon } from "@designcodeio/threeui";
import "@designcodeio/threeui/style.css";`,
    desc: "导入组件及共享样式文件",
  },
  {
    title: "渲染着色器组件",
    file: "Hero.tsx",
    lang: "tsx",
    code: `import { AtTheHorizon } from "@designcodeio/threeui";
import "@designcodeio/threeui/style.css";

export function Hero() {
  return <AtTheHorizon />;
}`,
    desc: "AtTheHorizon 渲染 Three.js 着色器背景",
  },
  {
    title: "调节着色器参数",
    file: "Hero.tsx",
    lang: "tsx",
    code: `import { GradientCta } from "@designcodeio/threeui";

export function CTA() {
  return (
    <GradientCta
      mode="dark"
      hue={20}
      saturation={0.8}
      brightness={1}
    />
  );
}`,
    desc: "Neuform 组件支持 mode / hue / saturation / brightness",
  },
  {
    title: "子路径导入",
    file: "Hero.tsx",
    lang: "tsx",
    code: `import { AtTheHorizon } from "@designcodeio/threeui/components/AtTheHorizon";`,
    desc: "最小开发导入图，使用组件子路径",
  },
];

export function Install() {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const revealRef = useReveal<HTMLDivElement>();
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = async () => {
    const text = steps[active].code;
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      // 非安全上下文（http）或权限被拒时的降级方案
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        ta.remove();
      } catch {
        ok = false;
      }
    }

    setCopied(ok);
    setCopyFailed(!ok);
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      setCopyFailed(false);
    }, 2000);
  };

  return (
    <section
      id="install"
      className="relative py-24 sm:py-32 noise-overlay border-t border-edge"
    >
      <div className="absolute inset-0 arch-grid opacity-30 pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 reveal">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="tag text-accent">03</span>
              <span className="h-px w-16 bg-edge" />
              <span className="tag">快速开始</span>
            </div>
            <h2 className="font-display font-bold tracking-tighter text-ink text-[clamp(2rem,5vw,3.5rem)] leading-[0.95]">
              从安装到渲染
              <br />
              <span className="text-accent">只需五步</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex items-end">
            <p className="text-ink-muted leading-relaxed text-[15px] max-w-[40ch]">
              从 npm 安装 ThreeUI Community，导入组件与样式，
              在 React 中直接渲染 Three.js 着色器组件。
            </p>
          </div>
        </div>

        {/* 步骤 + 代码 */}
        <div
          ref={revealRef}
          className="reveal grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* 步骤列表 */}
          <div className="space-y-px">
            {steps.map((step, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-full text-left p-5 border transition-all duration-300 ${
                  active === i
                    ? "border-accent/40 bg-surface"
                    : "border-edge hover:border-edge-light hover:bg-surface/50"
                }`}
                style={{ transitionTimingFunction: "var(--ease-smooth)" }}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`font-mono text-sm pt-0.5 ${
                      active === i ? "text-accent" : "text-ink-faint"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-display font-medium text-[15px] tracking-tight mb-1 ${
                      active === i ? "text-ink" : "text-ink-muted"
                    }`}>
                      {step.title}
                    </h3>
                    <p className="text-[13px] text-ink-faint leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <span className={`font-mono text-[11px] pt-1 ${
                    active === i ? "text-accent" : "text-ink-faint"
                  }`}>
                    {step.lang}
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* 终端模拟器 */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="liquid-glass rounded-lg overflow-hidden">
              <div className="flex items-center gap-2 px-4 h-9 border-b border-edge bg-surface-2/50">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-edge-light" />
                  <div className="w-2.5 h-2.5 rounded-full bg-edge-light" />
                  <div className="w-2.5 h-2.5 rounded-full bg-edge-light" />
                </div>
                <span className="font-mono text-[11px] text-ink-faint ml-2">
                  {steps[active].file}
                </span>
                <button
                  onClick={copy}
                  className="ml-auto text-ink-faint hover:text-accent transition-colors"
                  aria-label={copied ? "已复制" : copyFailed ? "复制失败" : "复制代码"}
                  title={copied ? "已复制" : copyFailed ? "复制失败" : "复制代码"}
                >
                  {copied ? (
                    <svg className="w-3.5 h-3.5 text-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className={`w-3.5 h-3.5 ${copyFailed ? "text-accent" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m2 4v6a2 2 0 01-2 2h-8a2 2 0 01-2-2v-6a2 2 0 012-2h8a2 2 0 012 2z" />
                    </svg>
                  )}
                </button>
              </div>
              <div className="p-5 bg-canvas/50 overflow-x-auto">
                <pre className="font-mono text-[13px] leading-[1.7]">
                  <code>
                    {steps[active].code.split("\n").map((line, j) => (
                      <div key={j} className="flex">
                        <span className="text-ink-faint select-none w-8 flex-shrink-0 text-right pr-4">
                          {String(j + 1).padStart(2, " ")}
                        </span>
                        <span
                          className={
                            line.startsWith("import") || line.startsWith("export")
                              ? "text-accent"
                              : line.includes("@designcodeio")
                              ? "text-ink"
                              : line.startsWith("return")
                              ? "text-accent"
                              : "text-ink-muted"
                          }
                        >
                          {line || " "}
                        </span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>

            {/* 资源提示 */}
            <div className="mt-4 border border-edge rounded-lg p-4 flex items-start gap-3">
              <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-[13px] text-ink-muted leading-relaxed">
                渲染完整 HTML 文档的组件期望运行时文件位于根相对 URL。
                已将{" "}
                <code className="text-accent font-mono text-[12px]">
                  lib-dist/assets/
                </code>
                {" "}复制到{" "}
                <code className="text-accent font-mono text-[12px]">
                  public/assets/
                </code>
                {" "}确保正确加载。
              </p>
            </div>
          </div>
        </div>

        {/* 本地运行 */}
        <div className="reveal mt-12 grid grid-cols-1 sm:grid-cols-2 gap-px bg-edge border border-edge">
          <div className="bg-canvas p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="tag">开发模式</span>
              <span className="flex items-center gap-1.5 text-pulse text-[11px] font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-pulse breathe-dot" />
                就绪
              </span>
            </div>
            <code className="font-mono text-sm text-ink">
              <span className="text-ink-faint">$</span> npm run dev
            </code>
          </div>
          <div className="bg-canvas p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="tag">生产构建</span>
              <span className="tag text-accent">完整检查</span>
            </div>
            <code className="font-mono text-sm text-ink">
              <span className="text-ink-faint">$</span> npm run build
            </code>
          </div>
        </div>
      </div>
    </section>
  );
}
