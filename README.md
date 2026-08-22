# ThreeUI Community

ThreeUI 的开源、免登录版本。它与主项目使用相同的应用外壳、布局、导航、浏览网格、搜索、主题、响应式行为、组件页面、实时渲染器、控件、变体选择器以及源代码标签页。

目录层面的唯一产品级差异在于：移除了 Pro 与 Beta 组件。每个 Community 组件都保留了其全部免费变体与控件。

[浏览 ThreeUI](https://threeui.com) · [在 GitHub 上查看源码](https://github.com/MengTo/threeui)

![ThreeUI Community 预览](https://raw.githubusercontent.com/MengTo/threeui/main/assets/preview.jpg)

## 包含内容

- 50 个 Community 父组件
- 111 条 Community 路由
- 141 条免费变体记录，外加 23 个单例组件（共 164 个浏览结果）
- 完整的 Community 实现源码及所需资源
- 不含认证、账户状态、结算运行时、Pro 实现或 Beta 实现
- `Get Pro`（获取 Pro）链接指向 `https://threeui.com/pricing`

## 本地运行

```bash
bun install
bun run dev
```

运行完整的发布边界、类型及生产构建检查：

```bash
bun run build
```

## 安装 React 包

从 npm 安装公开的 Community 组件库：

```bash
bun add @designcodeio/threeui
```

导入组件及共享样式：

```tsx
import { AtTheHorizon } from "@designcodeio/threeui";
import "@designcodeio/threeui/style.css";

export function Hero() {
  return <AtTheHorizon />;
}
```

如需最小的开发导入图，可使用组件子路径导入：

```tsx
import { AtTheHorizon } from "@designcodeio/threeui/components/AtTheHorizon";
```

渲染完整 HTML 文档的组件，期望其运行时文件位于与 ThreeUI 预览相同的根相对 URL 处。请将所需文件从 `node_modules/@designcodeio/threeui/lib-dist/assets/` 复制到你的应用 public 目录，或在支持时覆盖组件的 `sourceUrl` 或 `assetBaseUrl` 属性。

## Pro 源码获取

Pro 实现源码刻意不发布到 npm。活跃的 ThreeUI Pro 成员通过浏览器完成认证，并使用公开 CLI 下载已授权源码包：

```bash
bunx @designcodeio/threeui-cli add cross-beam
```

该 CLI 使用 OAuth with PKCE，以仅限所有者权限存储可刷新的会话，在每次服务端请求时校验账户授权，并且除非提供 `--force`，否则拒绝覆盖已更改的项目文件。运行 `bunx @designcodeio/threeui-cli --help` 可查看登录、登出、目标路径及开发端点等选项。

## 同步

该提交入库的仓库独立运行。维护者可从另一个单独保存的主项目快照刷新其 Community 子集：

```bash
bun run sync:community -- /path/to/main-threeui
```

同步采用失败即终止策略，在生成公开导入图前过滤 Pro 与 Beta，保留全部免费元数据与可选项，移除受限字体资源，并写出：

- [`public/community-sync-report.json`](https://github.com/MengTo/threeui/blob/main/public/community-sync-report.json) —— 数量统计及逐组件的变体/控件一致性报告
- [`public/source-code.json`](https://github.com/MengTo/threeui/blob/main/public/source-code.json) —— Code 标签页使用的 Community 源码包
- [`src/data/shaders.tsx`](https://github.com/MengTo/threeui/blob/main/src/data/shaders.tsx) —— 仅含 Community 的目录与渲染器导入

私有的 ThreeUI 仓库在每次成功推送到 `main` 后都会运行此同步。空操作（no-op）同步将直接退出而不发布。变更会更新 `automation/community-sync` 分支并在此打开一个待审查的拉取请求。新增公开组件、变体或控件对应次版本（minor）发布；移除对应主版本（major）发布；兼容的源码变更对应补丁（patch）发布。合并带版本的同步拉取请求后，将通过带溯源信息的 npm 可信发布方式发布新包。

公开工作流在发布前还会运行干净构建、边界审计、打包创建以及匿名安装冒烟测试。Pro 安装器单独进行版本管理与发布；Pro 组件内容的变更无需触发 CLI 发布。

## 许可证

应用代码、Community 组件代码，以及 ThreeUI 创作的 Community 图片采用 MIT 许可。打包的开源字体仍遵循 SIL 开放字体许可 1.1，打包的 Three.js 运行时文件仍为 MIT 许可。从 `https://threeui.com` 加载的远程目录缩略图与预览图不由本仓库再分发。详见 [`ASSET-LICENSES.md`](https://github.com/MengTo/threeui/blob/main/ASSET-LICENSES.md)、[`FONT-LICENSES.md`](https://github.com/MengTo/threeui/blob/main/FONT-LICENSES.md) 与 [`THIRD_PARTY_NOTICES.md`](https://github.com/MengTo/threeui/blob/main/THIRD_PARTY_NOTICES.md)。
