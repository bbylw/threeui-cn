import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

interface CompItem {
  name: string;
  cat: string;
  desc: string;
  module: string;
}

// 来自 @designcodeio/threeui 的真实 Community 组件
const components: CompItem[] = [
  { name: "AtTheHorizon", cat: "Background", module: "at-the-horizon", desc: "着色器渲染的地平线背景，实时动态渐变天空" },
  { name: "ThreeUIIntro", cat: "Brand", module: "neuform-isolated", desc: "品牌粒子动画，可调节色相、饱和度与亮度" },
  { name: "GradientCta", cat: "CTA", module: "neuform-isolated", desc: "渐变 CTA 按钮，Neuform 着色器引擎驱动" },
  { name: "FloatingDotsCta", cat: "CTA", module: "neuform-isolated", desc: "浮动粒子点阵 CTA 按钮" },
  { name: "LaunchButton", cat: "Button", module: "neuform-isolated", desc: "启动按钮组件，内置着色器动效" },
  { name: "PlasmaButton", cat: "Button", module: "neuform-isolated", desc: "等离子按钮，流体着色器渲染" },
  { name: "TactileButton", cat: "Button", module: "neuform-isolated", desc: "触感按钮，提供细腻的交互反馈" },
  { name: "ParticleWordmark", cat: "Brand", module: "neuform-isolated", desc: "粒子文字标识，品牌字粒子化渲染" },
  { name: "AudioWordmark", cat: "Brand", module: "neuform-isolated", desc: "音频可视化品牌标识" },
  { name: "EditorialIntroSection", cat: "Section", module: "maccess-elements", desc: "编辑性介绍区段，完整排版布局" },
  { name: "NewsletterFooterSection", cat: "Section", module: "maccess-elements", desc: "新闻通讯页脚区段，邮件订阅表单" },
  { name: "ExpanseField", cat: "Field", module: "neuform-isolated", desc: "广域场背景，沉浸式着色器效果" },
  { name: "VoidField", cat: "Field", module: "neuform-isolated", desc: "虚空场背景，深邃的空间感" },
  { name: "TopologyField", cat: "Field", module: "neuform-isolated", desc: "拓扑场背景，几何线条流动" },
  { name: "CloudField", cat: "Field", module: "neuform-isolated", desc: "云层场背景，柔和的体积渲染" },
  { name: "DataField", cat: "Field", module: "neuform-isolated", desc: "数据场背景，数据可视化纹理" },
  { name: "SparkBadge", cat: "Badge", module: "spark-badge", desc: "火花徽章组件，支持自定义 sourceUrl" },
  { name: "ParticleNetwork", cat: "Particle", module: "particle-network", desc: "粒子网络动画，节点连线交互" },
  { name: "ConstellationField", cat: "Particle", module: "constellation-field", desc: "星座场背景，星点连线效果" },
  { name: "NebulaBackground", cat: "Background", module: "nebula", desc: "星云背景，体积渲染的星云效果" },
  { name: "CrtBackground", cat: "Background", module: "crt", desc: "CRT 显示器背景，复古扫描线效果" },
  { name: "GlassmorphismCta", cat: "CTA", module: "neuform-isolated", desc: "玻璃态 CTA，毛玻璃质感" },
  { name: "GenerateButton", cat: "Button", module: "neuform-isolated", desc: "生成按钮，AI 风格加载动效" },
  { name: "IgnitionButton", cat: "Button", module: "neuform-isolated", desc: "点火按钮，能量充能效果" },
];

const categories = [
  "全部", "Background", "Brand", "CTA", "Button",
  "Section", "Field", "Badge", "Particle",
];

export function Components() {
  const [active, setActive] = useState("全部");
  const revealRef = useReveal<HTMLDivElement>();

  const filtered = active === "全部"
    ? components
    : components.filter((c) => c.cat === active);

  return (
    <section
      id="components"
      className="relative py-24 sm:py-32 noise-overlay border-t border-edge"
    >
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 reveal">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="tag text-accent">02</span>
              <span className="h-px w-16 bg-edge" />
              <span className="tag">组件目录</span>
            </div>
            <h2 className="font-display font-bold tracking-tighter text-ink text-[clamp(2rem,5vw,3.5rem)] leading-[0.95]">
              精选 {components.length} 个 Community 组件
              <br />
              <span className="text-ink-muted">来自 @designcodeio/threeui</span>
            </h2>
          </div>
          <div className="lg:col-span-3 lg:col-start-10 flex items-end">
            <a
              href="https://threeui.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-mono text-[13px] text-ink-muted hover:text-accent transition-colors"
            >
              浏览完整目录 →
            </a>
          </div>
        </div>

        {/* 分类过滤 */}
        <div className="flex flex-wrap gap-2 mb-12 reveal" role="group" aria-label="按分类筛选组件">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
              className={`px-3 py-1.5 rounded font-mono text-[12px] transition-all ${
                active === cat
                  ? "bg-accent text-canvas"
                  : "border border-edge text-ink-muted hover:border-edge-light hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 列表式组件展示 */}
        <div ref={revealRef} className="reveal-stagger divide-y divide-edge border-y border-edge">
          {filtered.map((c, i) => (
            <div
              key={c.name}
              className="group relative flex flex-col sm:grid sm:grid-cols-12 gap-3 sm:gap-4 py-5 px-2 hover:bg-surface/50 transition-colors"
              style={{ ["--stagger" as string]: i }}
            >
              {/* 序号 + 组件名行 */}
              <div className="flex items-center gap-3 sm:contents">
                <span className="font-mono text-xs text-ink-faint group-hover:text-accent transition-colors sm:pt-1 sm:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 sm:col-span-4">
                  <div className="font-display font-medium text-ink text-[15px] tracking-tight font-mono">
                    {c.name}
                  </div>
                  <div className="tag mt-1">{c.cat}</div>
                </div>
              </div>
              {/* 描述 */}
              <div className="text-ink-muted text-[14px] leading-relaxed self-center sm:col-span-4 sm:order-2">
                {c.desc}
              </div>
              {/* 模块 + 箭头 */}
              <div className="flex items-center justify-between sm:contents">
                <div className="flex items-center self-center sm:col-span-1 sm:order-3">
                  <span className="tag text-ink-faint">{c.module}</span>
                </div>
                <div className="flex items-center justify-end self-center sm:col-span-1 sm:order-4" aria-hidden="true">
                  <span className="text-ink-faint group-hover:text-accent group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 底部提示 */}
        <div className="reveal mt-8 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-pulse breathe-dot" />
          <p className="tag">
            仅展示部分 Community 组件 · npm install @designcodeio/threeui 获取全部
          </p>
        </div>
      </div>
    </section>
  );
}
