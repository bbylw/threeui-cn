import { useReveal } from "../hooks/useReveal";

const syncSteps = [
  {
    num: "01",
    title: "失败即终止",
    desc: "同步采用失败即终止策略，在生成公开导入图前过滤 Pro 与 Beta",
  },
  {
    num: "02",
    title: "保留元数据",
    desc: "保留全部免费元数据与可选项，移除受限字体资源",
  },
  {
    num: "03",
    title: "生成报告",
    desc: "写出 community-sync-report.json — 数量统计及逐组件一致性报告",
  },
  {
    num: "04",
    title: "源码包",
    desc: "写出 source-code.json — Code 标签页使用的 Community 源码包",
  },
  {
    num: "05",
    title: "CI/CD 自动化",
    desc: "私有仓库每次成功推送 main 后运行同步，空操作直接退出不发布",
  },
  {
    num: "06",
    title: "可信发布",
    desc: "通过带溯源信息的 npm 可信发布方式发布新包",
  },
];

const versionPolicy = [
  { type: "Major", desc: "移除组件", example: "v2.0.0" },
  { type: "Minor", desc: "新增组件 / 变体 / 控件", example: "v1.1.0" },
  { type: "Patch", desc: "兼容源码变更", example: "v1.0.1" },
];

export function Sync() {
  const revealRef = useReveal<HTMLDivElement>();

  return (
    <section
      id="sync"
      className="relative py-24 sm:py-32 noise-overlay border-t border-edge"
    >
      <div className="absolute inset-0 arch-grid opacity-30 pointer-events-none"></div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 reveal">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="tag text-accent">04</span>
              <span className="h-px w-16 bg-edge" />
              <span className="tag">自动化同步</span>
            </div>
            <h2 className="font-display font-bold tracking-tighter text-ink text-[clamp(2rem,5vw,3.5rem)] leading-[0.95]">
              从主项目到
              <br />
              <span className="text-accent">Community</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 flex items-end">
            <p className="text-ink-muted leading-relaxed text-[15px] max-w-[40ch]">
              私有 ThreeUI 仓库在每次成功推送 main 后自动同步 Community 子集，
              确保开源版本始终与主项目保持一致。
            </p>
          </div>
        </div>

        {/* 时间线 — 垂直交替 */}
        <div ref={revealRef} className="reveal-stagger grid grid-cols-1 lg:grid-cols-2 gap-px bg-edge border-y border-edge mb-16">
          {syncSteps.map((s, i) => (
            <div
              key={s.num}
              className="group relative bg-canvas p-6 sm:p-8 hover:bg-surface/50 transition-colors"
              style={{ ["--stagger" as string]: i }}
            >
              <div className="flex items-start gap-4">
                <span className="font-mono font-bold text-2xl text-edge-light group-hover:text-accent transition-colors">
                  {s.num}
                </span>
                <div className="flex-1">
                  <h3 className="font-display font-medium text-ink text-lg tracking-tight mb-2">
                    {s.title}
                  </h3>
                  <p className="text-[14px] text-ink-muted leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 版本策略 — 三列分割条 */}
        <div className="reveal mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="tag text-accent">版本策略</span>
            <span className="h-px w-12 bg-edge" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-edge border border-edge">
            {versionPolicy.map((v) => (
              <div key={v.type} className="bg-canvas p-6 text-center">
                <div className="font-display font-bold text-3xl text-ink tracking-tighter mb-2">
                  {v.type}
                </div>
                <div className="text-[13px] text-ink-muted mb-4">{v.desc}</div>
                <code className="font-mono text-[11px] text-accent border border-edge rounded px-2 py-1 inline-block">
                  {v.example}
                </code>
              </div>
            ))}
          </div>
        </div>

        {/* CLI 命令 */}
        <div className="reveal border border-edge rounded-lg p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h3 className="font-display font-medium text-ink text-lg tracking-tight">
              Pro 源码获取
            </h3>
          </div>
          <p className="text-[14px] text-ink-muted leading-relaxed mb-4 max-w-[60ch]">
            Pro 实现源码刻意不发布到 npm。活跃的 ThreeUI Pro 成员通过浏览器完成认证，
            使用公开 CLI 下载已授权源码包。该 CLI 使用 OAuth with PKCE，以仅限所有者权限
            存储可刷新的会话，在每次服务端请求时校验账户授权。
          </p>
          <div className="flex items-center gap-3 bg-canvas/50 border border-edge rounded p-4 font-mono text-[13px]">
            <span className="text-ink-faint">$</span>
            <span className="text-ink">npx</span>
            <span className="text-accent">@designcodeio/threeui-cli</span>
            <span className="text-ink">add cross-beam</span>
            <span className="cursor-blink" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
