import { useReveal, useSpotlight, mergeRefs } from "../hooks/useReveal";

interface Feature {
  num: string;
  title: string;
  desc: string;
  span: string;
  detail?: string;
}

const features: Feature[] = [
  {
    num: "01",
    title: "AtTheHorizon",
    desc: "Three.js 着色器渲染的地平线背景组件，实时渲染动态渐变天空。支持 className 自定义样式。",
    span: "lg:col-span-2 lg:row-span-1",
    detail: "Three.js · GLSL · 实时渲染",
  },
  {
    num: "02",
    title: "GradientCta",
    desc: "基于 Neuform 着色器引擎的渐变 CTA 组件，支持 mode / hue / saturation / brightness 色彩控制。",
    span: "lg:col-span-1 lg:row-span-1",
    detail: "mode · hue · saturation · brightness",
  },
  {
    num: "03",
    title: "EditorialIntroSection",
    desc: "编辑性介绍区段组件，提供完整的排版布局与响应式行为。",
    span: "lg:col-span-1 lg:row-span-1",
  },
  {
    num: "04",
    title: "NewsletterFooterSection",
    desc: "新闻通讯页脚区段，开箱即用的邮件订阅表单与布局。",
    span: "lg:col-span-1 lg:row-span-1",
  },
  {
    num: "05",
    title: "ThreeUIIntro",
    desc: "ThreeUI 品牌动画组件，粒子着色器渲染的品牌标识。可调节色相与亮度。",
    span: "lg:col-span-1 lg:row-span-1",
  },
  {
    num: "06",
    title: "50 个 Community 组件",
    desc: "AmberHalftone、FluxVortex、ParticleWordmark、EmberStorm 等 50 个父组件，141 条免费变体。",
    span: "lg:col-span-2 lg:row-span-1",
    detail: "Three.js · WebGL · GLSL · Canvas",
  },
];

export function Features() {
  const revealRef = useReveal<HTMLDivElement>();
  const spotlightRef = useSpotlight<HTMLDivElement>();

  return (
    <section
      id="features"
      className="relative py-24 sm:py-32 noise-overlay border-t border-edge"
    >
      <div className="absolute inset-0 arch-grid-dense opacity-30 pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Section header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 reveal">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="tag text-accent">01</span>
              <span className="h-px w-16 bg-edge" />
              <span className="tag">核心特性</span>
            </div>
            <h2 className="font-display font-bold tracking-tighter text-ink text-[clamp(2rem,5vw,3.5rem)] leading-[0.95]">
              真实 Three.js
              <br />
              着色器<span className="text-accent"> 组件</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex items-end">
            <p className="text-ink-muted leading-relaxed text-[15px] max-w-[40ch]">
              来自 ThreeUI Community 的真实 React 组件——基于 Three.js / WebGL / GLSL 渲染。
              可通过 npm 安装，导入即用。
            </p>
          </div>
        </div>

        {/* Bento 网格 */}
        <div
          ref={mergeRefs(revealRef, spotlightRef)}
          className="reveal-stagger grid grid-cols-1 lg:grid-cols-4 gap-px bg-edge lg:auto-rows-[240px]"
        >
          {features.map((f, i) => (
            <div
              key={f.num}
              className={`spotlight-card liquid-glass-hover group relative bg-canvas p-6 sm:p-8 ${f.span}`}
              style={{ ["--stagger" as string]: i }}
            >
              <div className="flex items-start justify-between mb-6">
                <span className="font-mono text-xs text-ink-faint">
                  {f.num}
                </span>
                <div className="w-6 h-px bg-edge-light group-hover:bg-accent group-hover:w-12 transition-all duration-500" aria-hidden="true" />
              </div>

              <h3 className="font-display font-semibold text-ink text-xl tracking-tight mb-3 font-mono">
                {f.title}
              </h3>

              <p className="text-ink-muted text-[14px] leading-relaxed max-w-[45ch]">
                {f.desc}
              </p>

              {f.detail && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {f.detail.split(" · ").map((d) => (
                    <span
                      key={d}
                      className="tag px-2 py-1 border border-edge rounded text-[10px]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              )}

              <span
                className="absolute bottom-4 right-4 font-mono font-bold text-6xl text-edge select-none opacity-30 group-hover:opacity-50 group-hover:text-accent transition-all duration-500"
                aria-hidden="true"
              >
                {f.num}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
