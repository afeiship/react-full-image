# react-full-image

> Full page background image for react.

[![version][version-image]][version-url]
[![license][license-image]][license-url]
[![size][size-image]][size-url]
[![download][download-image]][download-url]

铺满视口的背景图片组件：渲染一个原生 `img`，默认 `fixed` 定位并等比缩放，加载完成后可触发由模糊到清晰的入场效果。

```jsx
import { ReactFullImage } from '@jswork/react-full-image';
import '@jswork/react-full-image/style.css';

<ReactFullImage animation="blur" src="/bg.jpg" alt="背景图" />;
```

旧版默认导出仍然保留，与具名导出等价：

```jsx
import ReactFullImage from '@jswork/react-full-image';
```

样式是独立产物 `dist/style.css`，从 `exports["./style.css"]` 引入，JS 里不带样式副作用。

| prop | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `src` | `string` | — | 图片地址，透传给 `img` |
| `alt` | `string` | — | 替代文本，透传给 `img` |
| `animation` | `'blur' \| null` | `null` | 加载完成后由模糊过渡到清晰 |
| `className` | `string` | — | 附加类名，与 `react-full-image` 一起写到根节点 |
| `onLoad` | `(event) => void` | — | 加载完成回调，组件内部同时更新 `data-loaded` |
| 其他 `img` 属性 | — | — | 如 `style`、`loading`、`referrerPolicy` 等，原样透传 |

组件会在根节点写入 `data-component="react-full-image"`；指定 `animation="blur"` 时写入 `data-animation="blur"`，加载完成后 `data-loaded` 从 `"false"` 变为 `"true"`。

默认最小宽度为 `1280px`，通过 CSS 变量覆盖：

```css
.my-hero .react-full-image {
  --rfi-min-width: 1920px;
}
```

工程侧：**rslib** 打包（ESM + d.ts + 独立 CSS），**Rspress** 出文档和可交互 demo，**Rstest** 跑测试。文档里的 `` ```jsx preview `` 代码块会被实时编译成组件预览，不需要单独的 example 工程，也不用 iframe 套壳。

## 快速开始

```bash
pnpm install
pnpm dev        # 起文档站（改 src 即时热更新，端口 4321）
pnpm test       # 跑测试
pnpm build      # 构建库到 dist/
```

## 命令

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | Rspress 文档站开发服务器（默认 `http://localhost:4321/`） |
| `pnpm build` | 构建库（ESM + d.ts + css） |
| `pnpm test` / `pnpm test:watch` | Rstest + Testing Library |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm docs:build` | 构建静态文档站到 `doc_build/` |
| `pnpm docs:preview` | 本地预览构建产物（默认端口 4321） |
| `pnpm release` | release-it 发版（打 tag + GitHub Release） |

## 目录

```text
├── src/
│   ├── full-image.tsx           组件本体 + props 定义
│   ├── style.css                组件样式
│   └── index.tsx                对外出口（具名 + 默认）
├── __sites__/                   文档站（Rspress root）
│   ├── _meta.json               侧边栏顺序
│   ├── index.mdx                首页
│   ├── full-image.mdx           组件文档
│   └── public/                  PWA 资源与示例图片
├── docs/                        AI 协作产出的 markdown，不参与构建
├── __tests__/
│   └── full-image.test.tsx      用例
├── scripts/stamp.mjs            构建戳注入
├── rslib.config.ts              库构建
└── rspress.config.ts             文档站
```

## 约定

- 文档站源码在 `__sites__/`，`docs/` 留给 AI 生成的需求/方案 markdown，两者互不干扰。
- 单组件库：组件占 `src/full-image.tsx`，样式固定 `src/style.css`，由 `src/index.tsx` 导出。
- props 的 JSDoc（中文说明 + `@default`）会被 `@rspress/plugin-api-docgen` 抽成文档里的 API 表格。
- 类名前缀固定用包名 `react-full-image`，同时落到 `data-component` 上，方便测试和外部覆盖样式。

## 文档里的 demo

````mdx
```jsx preview
import { ReactFullImage } from '@jswork/react-full-image';

export default () => <ReactFullImage src="/bg.jpg" alt="背景图" />;
```
````

`rspress.config.ts` 里把包名 alias 到了 `src/`，所以 demo 走源码，改组件文档立刻更新。

## 发版

```bash
pnpm release          # 交互式选择版本号
pnpm release -- --ci  # CI / 非交互
```

`.release-it.json` 做的事：交互选版本 → 跑 `t2k` → `pnpm run build` → commit + 打 `v<version>` tag → 建 GitHub Release，release notes 从 `git log` 生成。

两个前提：

- `release-it` 用的是全局安装的版本（模板不把它放进 devDependencies）。
- GitHub Release 需要能认证：本地已登录 `gh` 就行，CI 里给 `GITHUB_TOKEN`。

## 部署文档站

`pnpm docs:build` 产出的 `doc_build/` 是纯静态站点，丢到任意静态托管即可。

仓库自带 `.github/workflows/docs.yml`，`main` 分支 push 后自动构建并发布到 GitHub Pages（首次需要在仓库 Settings → Pages 里把 Source 选成 GitHub Actions）。

部署到项目页（`https://<user>.github.io/<repo>/`）时，构建环境变量 `DOC_BASE` 要设成 `/react-full-image/`，否则静态资源路径会 404 —— workflow 里已经填好。

[version-image]: https://img.shields.io/npm/v/@jswork/react-full-image
[version-url]: https://npmjs.org/package/@jswork/react-full-image
[license-image]: https://img.shields.io/npm/l/@jswork/react-full-image
[license-url]: https://github.com/afeiship/react-full-image/blob/master/LICENSE.txt
[size-image]: https://img.shields.io/bundlephobia/minzip/@jswork/react-full-image
[size-url]: https://github.com/afeiship/react-full-image/blob/master/dist/index.js
[download-image]: https://img.shields.io/npm/dm/@jswork/react-full-image
[download-url]: https://www.npmjs.com/package/@jswork/react-full-image
