import { useEffect, useRef } from "react";

/**
 * useGlobalReveal — 全局滚动入场观察器（应用根级调用一次）
 *
 * 观察文档中所有 .reveal / .reveal-stagger 元素，进入视口时添加 .in-view。
 * 解决局部 useReveal 只覆盖自身子树的问题：许多区块头、筛选栏、提示条
 * 是观察容器的兄弟节点，此前永远不会显示。
 * MutationObserver 兜底后续动态插入的同名元素。
 */
export function useGlobalReveal() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    const observeAll = () => {
      document
        .querySelectorAll(".reveal:not(.in-view), .reveal-stagger:not(.in-view)")
        .forEach((el) => io.observe(el));
    };
    observeAll();

    let mo: MutationObserver | undefined;
    if (typeof MutationObserver !== "undefined") {
      mo = new MutationObserver(observeAll);
      mo.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      io.disconnect();
      mo?.disconnect();
    };
  }, []);
}

/**
 * useReveal — 基于 IntersectionObserver 的滚动入场触发器
 * 为带有 `.reveal` 或 `.reveal-stagger` 的元素在进入视口时添加 `.in-view`
 *
 * 返回一个 ref callback，可安全地与其它 ref 合并使用。
 * ref 会在 effect 中被读取，而不是在 effect 的依赖中，
 * 所以回调 ref 的每次重新创建不会导致 effect 重复运行。
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    // 观察容器自身（如果它本身也是 reveal / reveal-stagger）
    if (
      el.classList.contains("reveal") ||
      el.classList.contains("reveal-stagger")
    ) {
      observer.observe(el);
    }

    // 观察所有嵌套的 .reveal / .reveal-stagger 子元素
    const targets = el.querySelectorAll<HTMLElement>(
      ".reveal:not(.in-view), .reveal-stagger:not(.in-view)"
    );
    targets.forEach((t) => observer.observe(t));

    return () => observer.disconnect();
  }, []);

  return ref;
}

/**
 * useSpotlight — 追踪鼠标位置，写入 CSS 变量 --mx / --my
 */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const cards = el.querySelectorAll<HTMLElement>(".spotlight-card");

    const handlers: Array<{ el: HTMLElement; fn: (e: MouseEvent) => void }> = [];

    cards.forEach((card) => {
      const fn = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      };
      card.addEventListener("mousemove", fn);
      handlers.push({ el: card, fn });
    });

    return () => {
      handlers.forEach(({ el, fn }) => el.removeEventListener("mousemove", fn));
    };
  }, []);

  return ref;
}

/**
 * useCountUp — 数字从 0 滚动到目标值
 * 尊重 prefers-reduced-motion：减弱动画时直接显示最终值。
 */
export function useCountUp(target: number, duration = 1400) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId = 0;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      el.textContent = target.toString();
      return;
    }

    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            const start = performance.now();
            const tick = (now: number) => {
              if (!el.isConnected) return;
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              el.textContent = Math.floor(eased * target).toString();
              if (progress < 1) rafId = requestAnimationFrame(tick);
              else el.textContent = target.toString();
            };
            rafId = requestAnimationFrame(tick);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, duration]);

  return ref;
}

/**
 * mergeRefs — 合并多个 ref（对象 ref 或回调 ref）到一个回调 ref
 * 解决同一个 DOM 元素需要被多个 hook 的 ref 引用的问题。
 */
export function mergeRefs<T extends HTMLElement>(
  ...refs: Array<React.Ref<T> | undefined>
): (el: T | null) => void {
  return (el: T | null) => {
    refs.forEach((ref) => {
      if (!ref) return;
      if (typeof ref === "function") {
        ref(el);
      } else {
        (ref as React.MutableRefObject<T | null>).current = el;
      }
    });
  };
}
