import { Component, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * DeferredMount — 元素接近视口时才挂载子组件
 * 用于推迟 Three.js 着色器组件的 chunk 加载与 WebGL 上下文创建，
 * 显著降低首屏加载成本（ThreeUIIntro 单 chunk 约 526KB）。
 * rootMargin 提前预加载，用户滚动到时通常已就绪。
 */
export function DeferredMount({
  children,
  fallback,
  rootMargin = "600px",
  className,
}: {
  children: ReactNode;
  fallback?: ReactNode;
  rootMargin?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || mounted) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted, rootMargin]);

  return (
    <div ref={ref} className={className}>
      {mounted ? children : fallback}
    </div>
  );
}

type ErrorBoundaryProps = { children: ReactNode; fallback?: ReactNode };
type ErrorBoundaryState = { hasError: boolean };

/**
 * ErrorBoundary — 捕获懒加载 chunk 失败等渲染错误，
 * 避免整个页面白屏。
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="flex items-center justify-center min-h-[200px] w-full">
            <span className="tag">组件加载失败，请刷新重试</span>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
