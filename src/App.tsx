import { lazy, Suspense } from "react";
import "@designcodeio/threeui/style.css";
import { useGlobalReveal } from "./hooks/useReveal";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Components } from "./components/Components";
import { Install } from "./components/Install";
import { Sync } from "./components/Sync";
import { Footer } from "./components/Footer";
import { DeferredMount, ErrorBoundary } from "./components/Deferred";

// 懒加载 ThreeUI 重量级组件（内含 Three.js 运行时）
const AtTheHorizon = lazy(() =>
  import("@designcodeio/threeui/components/AtTheHorizon").then((m) => ({
    default: m.AtTheHorizon,
  }))
);
const ThreeUIIntro = lazy(() =>
  import("@designcodeio/threeui/components/ThreeUIIntro").then((m) => ({
    default: m.ThreeUIIntro,
  }))
);
const NewsletterFooterSection = lazy(() =>
  import("@designcodeio/threeui/components/NewsletterFooterSection").then((m) => ({
    default: m.NewsletterFooterSection,
  }))
);

function ThreeUILoader({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center min-h-[200px] w-full">
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-accent breathe-dot" />
        <span className="tag">{label}</span>
      </div>
    </div>
  );
}

export default function App() {
  useGlobalReveal();

  return (
    <div id="top" className="min-h-[100dvh] bg-canvas text-ink overflow-x-hidden">
      <Navbar />
      <main>
        {/* Hero — 集成 AtTheHorizon 着色器作为视觉背景（接近视口才加载） */}
        <Hero>
          <DeferredMount
            rootMargin="200px"
            className="w-full h-full"
            fallback={<ThreeUILoader label="正在加载着色器…" />}
          >
            <ErrorBoundary>
              <Suspense fallback={<ThreeUILoader label="正在加载着色器…" />}>
                <AtTheHorizon className="w-full h-full" />
              </Suspense>
            </ErrorBoundary>
          </DeferredMount>
        </Hero>

        <Features />

        {/* ThreeUIIntro — 展示 ThreeUI 品牌动画 */}
        <section className="relative noise-overlay border-t border-edge min-h-[400px]">
          <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 py-16 sm:py-24">
            <div className="reveal flex items-center gap-3 mb-8">
              <span className="tag text-accent">05</span>
              <span className="h-px w-16 bg-edge" />
              <span className="tag">品牌动画</span>
            </div>
            <div className="h-[300px]">
              <DeferredMount fallback={<ThreeUILoader label="正在加载 ThreeUI Intro…" />}>
                <ErrorBoundary>
                  <Suspense fallback={<ThreeUILoader label="正在加载 ThreeUI Intro…" />}>
                    <ThreeUIIntro mode="dark" hue={20} saturation={0.8} brightness={1} />
                  </Suspense>
                </ErrorBoundary>
              </DeferredMount>
            </div>
          </div>
        </section>

        <Components />
        <Install />
        <Sync />

        {/* Footer — 集成 NewsletterFooterSection（组件 height:100% + container-type:size，需确定高度容器） */}
        <Footer>
          <DeferredMount
            className="h-[300px] sm:h-[360px]"
            fallback={<ThreeUILoader label="正在加载页脚组件…" />}
          >
            <ErrorBoundary>
              <Suspense fallback={<ThreeUILoader label="正在加载页脚组件…" />}>
                <NewsletterFooterSection />
              </Suspense>
            </ErrorBoundary>
          </DeferredMount>
        </Footer>
      </main>
    </div>
  );
}
