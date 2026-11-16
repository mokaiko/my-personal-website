# 个人网站 TypeScript 重构设计

- 日期：2026-11-16
- 状态：已确认（写实施计划时做过一次修订，见下）
- 线上地址：https://mokaiko.vercel.app/

> **修订（写实施计划时查文档后做的调整）**
>
> 1. TypeScript 由 7.0 改为 **6.0.x**。`eslint-config-next/typescript` 依赖的 typescript-eslint 只支持 `typescript <6.1.0`，而 TS 7 没有 JS API，ESLint 会直接崩溃。TS 6 是官方的过渡版本，默认值与 TS 7 一致，生态兼容。
> 2. Node 下限改为 `>=22.13`。Vitest 5 要求 `^22.12 || ^24`，ESLint 10 要求 `^22.13 || >=24`。
> 3. 字典新增 `ui` 组（语言切换导航和弹窗关闭按钮的无障碍标签），三种语言都有。
> 4. 大图弹窗里的图片用 `unoptimized`（原图直出）。否则 next/image 不会放大图片，在高分屏上大图的显示尺寸会比原来小。缩略图仍走优化（`sizes="128px"`，所有原图宽度 ≥ 441px，显示尺寸不变）。
> 5. 「关于我」的空标题：经核对，它的 `mb-4` 会和上方 `mb-8` 发生外边距折叠，对版面没有任何影响，所以直接删除，不需要占位。
> 6. Next 16 的 `images.qualities` 默认已经是 `[75]`，不再显式配置。远程技能小图标（16px）用 `unoptimized`，所以 `remotePatterns` 只放行 seadn.io，并且要求查询串精确为 `?w=1000`。
> 7. 证书区和项目区共用一个泛型组件 `showcase-section.tsx`，替代原计划中的 `certificates-section`、`projects-section`、`category-group` 三个组件。`isBulletLine` 放在 `src/lib/description.ts`。不再单独建 `content/profile.ts`。
> 8. 语言匹配使用 `lookup` 算法（按 RFC 4647 逐级截断，例如 `zh-Hant-TW` → `zh`），结果可预测。
> 9. 新增差异：弹窗处于浏览器的顶层（top layer），会盖住顶栏。原来顶栏在遮罩之上。

## 1. 背景

现状：Next.js 12.3（Pages Router）+ React 18 + Tailwind 3.4，纯 JavaScript。全部内容（三语文案、链接、图片、组件、页面）集中在 `pages/index.js` 一个 1365 行的文件里。

多语言是单 URL + 客户端 `useState` 切换：

- 默认日语，刷新后回到日语，不记住用户的选择
- `<html lang>` 固定为 `en`
- 翻译对象没有类型约束，例如 `aboutTitle` 引用了不存在的字段，导致页面上一直有一个空标题

## 2. 目标与非目标

**目标**

- 全部代码改为 TypeScript（strict），采用当前最新稳定版本的技术栈
- 按职责拆分：翻译、与语言无关的内容数据、组件、路由各自独立
- 多语言改为按路径区分（`/ja` `/en` `/zh`），翻译完整性由编译期保证
- 页面外观和交互保持不变（例外见第 12 节）

**非目标**

- 不改文案内容，不新增语言，不新增页面或功能
- 不翻译图片的 alt 文字（现状是英文，保持不变）
- 不做 SEO 优化（站点保持 `noindex, nofollow`）

## 3. 决策记录

| 决策 | 结论 | 理由 |
|---|---|---|
| 框架 | Next.js 16 App Router + React 19 + Tailwind 4 + TS 7 | Next 12 已停止维护；部署方式（Vercel）不变 |
| 多语言 URL | 按路径分：`/ja` `/en` `/zh` | 每种语言一个静态页面，`<html lang>` 正确，链接可分享 |
| 访问 `/` | 按 cookie → `Accept-Language` → 日语的顺序跳转 | 用户选择 |
| i18n 实现 | 自建类型安全字典（Next 官方指南模式），不用 i18n 库 | 单页、纯文本加列表，用不到 ICU；零依赖，类型约束最严 |
| 空标题 `aboutTitle` | 保持原样（不显示标题，保留间距），删除未使用的 `about` 字段 | 用户选择：视觉上完全不变 |

## 4. 技术栈与版本

以实施时 npm 上的最新稳定版为准。2026-11-16 查到的版本：

- next 16.4.x / react 19.3.x / react-dom 19.3.x
- typescript ~6.0.3：受 typescript-eslint 的 peer 范围限制（见修订 1）
- tailwindcss 4.3.x + @tailwindcss/postcss
- eslint 10.x + eslint-config-next 16.4.x + eslint-config-prettier
- prettier + prettier-plugin-tailwindcss
- vitest 5 + vite 8（Vitest 5 把 vite 改成了 peer 依赖）
- @formatjs/intl-localematcher + negotiator（只在 proxy 里用）
- Node.js `>=22.13`（见修订 2）

## 5. 目录结构

```
src/
  app/
    [lang]/
      layout.tsx          # 根布局：<html lang>、generateMetadata、generateStaticParams、dynamicParams = false
      page.tsx            # 组装各区块
    globals.css
  proxy.ts                # 只匹配不带语言前缀的路径，负责重定向
  i18n/
    config.ts             # locales、defaultLocale、htmlLang 映射、按钮文字、cookie 名与有效期
    negotiate.ts          # 纯函数：选出目标语言
    types.ts              # Dictionary 接口
    dictionaries/
      ja.ts en.ts zh.ts
    get-dictionary.ts     # import 'server-only'
  content/                # 与语言无关的数据
    types.ts
    profile.ts            # 头像
    skills.ts             # 技能分组、标签、图标
    certificates.ts       # 证书分组与卡片（图片、链接、meta）
    projects.ts           # 项目分组与卡片
    contacts.ts           # Email / LinkedIn / GitHub / Discord
  components/
    （见第 8 节）
  assets/                 # 原 public/ 下的图片，文件名统一改成小写 kebab-case
public/
  favicon.svg             # 只保留 favicon
```

## 6. 多语言与路由

### 6.1 语言配置（`i18n/config.ts`）

```ts
export const locales = ['ja', 'en', 'zh'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ja';
export const htmlLang: Record<Locale, string> = { ja: 'ja', en: 'en', zh: 'zh-CN' };
export const localeLabels: Record<Locale, string> = { en: 'EN', zh: '中文', ja: '日本語' };
export const switcherOrder: readonly Locale[] = ['en', 'zh', 'ja'];
export const LOCALE_COOKIE = 'NEXT_LOCALE';
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
export function isLocale(value: string): value is Locale;
```

语言切换按钮按 `switcherOrder`（EN、中文、日本語）排列，和现在一致。这个顺序与 `locales` 的声明顺序无关。

### 6.2 静态生成

- `app/[lang]/layout.tsx` 用 `generateStaticParams` 返回 3 种语言，并设置 `dynamicParams = false`，其他语言一律 404。
- 页面通过 `await params` 拿到 `lang`，用 `isLocale` 收窄类型；不合法时调用 `notFound()`。
- 字典只在 Server Component 里加载（`server-only`），不会进入客户端 bundle。

### 6.3 proxy（`src/proxy.ts`）

- **matcher 只匹配不带语言前缀、也不是静态资源的路径**：排除 `_next`、`api`、带扩展名的文件，以及 `ja`、`en`、`zh` 开头的路径（用 `(?!(?:ja|en|zh)(?:/|$))`，避免误伤 `/japan` 这样的路径）。因此三个语言页面直接由 CDN 返回静态文件，不会触发 proxy。
- matcher 必须是常量字符串，语言列表只能在正则里再写一遍。用单元测试保证它和 `config.ts` 一致（借助 `next/experimental/testing/server` 的 `unstable_doesMiddlewareMatch`）。
- 逻辑：`negotiateLocale({ cookie, acceptLanguage })` 选出语言，然后重定向（307）到 `/${locale}${pathname}`，同时保留 query。
  - 例如协商出 `en` 时：`/` → `/en`，`/foo` → `/en/foo`，后者是 404，在对应语言的布局里显示。
- proxy 不写 cookie。原因是 Link 预取 `/en`、`/zh` 时也会经过 proxy，在这里写会把 cookie 改乱。

### 6.4 语言协商（`i18n/negotiate.ts`）

```ts
export function negotiateLocale(input: { cookie?: string; acceptLanguage?: string | null }): Locale
```

1. cookie 的值是合法语言 → 直接用
2. 否则用 `negotiator` 解析 `Accept-Language`，再用 `@formatjs/intl-localematcher` 的 `match` 匹配，`zh-TW`、`zh-HK`、`zh-Hans-CN` 都会落到 `zh`
3. 都不行就用 `ja`；`Accept-Language` 格式错误时也回落到 `ja`，不抛异常

### 6.5 语言切换（`components/language-switcher.tsx`，客户端组件）

- 每种语言一个 `<Link href={`/${locale}`} replace scroll={false}>`：切换后滚动位置不变，不新增浏览记录，和原来的行为一致。
- `onClick` 时写入 cookie：`NEXT_LOCALE=<locale>; path=/; max-age=31536000; samesite=lax`。
- 当前语言的按钮带 `aria-current="page"`，样式和原来的选中态相同。

## 7. 字典与内容数据

### 7.1 Dictionary 接口（`i18n/types.ts`）

以接口为准，`ja.ts`、`en.ts`、`zh.ts` 都写成 `export const xx = { ... } satisfies Dictionary`。任何一种语言缺字段、多字段或类型不对，编译都会报错。

```ts
export interface ShowcaseText {
  title: string;
  description: readonly string[]; // 每行一项；以 ✓ 或 ・ 开头的行做悬挂缩进
}

export interface Dictionary {
  meta: { title: string };
  profile: { name: string; location: string; position: string; positionSub: string; bio: string };
  skills: { heading: string; groups: Record<SkillGroupId, string> };
  certificates: {
    heading: string;
    groups: Record<CertificateGroupId, string>;
    items: Record<CertificateId, ShowcaseText>;
  };
  projects: {
    heading: string;
    groups: Record<ProjectGroupId, string>;
    items: Record<ProjectId, ShowcaseText>;
  };
  metaLabels: Record<MetaLabel, string>; // issuer / issuedAt / owner / contract / network
  actions: Record<ActionId, string>; // viewNft / verifyTransaction / viewProject / viewWebsite / viewIntroVideo
  contact: { heading: string };
  ui: { languageSwitcher: string; close: string }; // 无障碍标签（见修订 3）
}
```

- ID 联合类型在 `content/types.ts` 里显式声明，内容数据和字典都引用它们：
  - `SkillGroupId`：`llm` `tools` `ml`
  - `CertificateGroupId`：`ai` `nft`
  - `CertificateId`：`claudeCode101` `aiCapabilities` `alchemyU` `encode` `ethereum10Years`
  - `ProjectGroupId`：`edu` `life` `web3`
  - `ProjectId`：`nyushi` `firstra` `integralPractice` `tokyoChinese` `nitchuGakuin` `volcano` `apollo` `hashtag` `cryptoTrends`
- 原字典里以下字段迁移到 `content/`，因为三种语言的值完全相同：技能标签（`aiSkills_*_tags`）、链接文字 "App Store" 和 "GitHub"。
- 删除未使用的字段：`about`。原 `aboutText` 改名为 `profile.bio`。
- 说明文字迁移规则：原字符串按 `\n` 拆开，每行去掉首尾空白，丢弃空行。这和原 `CardDesc` 的渲染结果完全一致。除去首尾空白以外，不改动任何文字和措辞。

### 7.2 内容数据（`content/types.ts`）

```ts
export type Accent = 'orange' | 'blue' | 'rose' | 'emerald' | 'violet';

export interface RemoteImage { src: string; width: number; height: number }
export interface ShowcaseImage { src: StaticImageData | RemoteImage; alt: string }

export type LinkLabel = { action: ActionId } | { text: string };
export interface ShowcaseLink { href: string; label: LinkLabel; primary?: boolean }

export interface MetaEntry { label: MetaLabel; value: string }

export interface ShowcaseItem<Id extends string> {
  id: Id;
  accent: Accent;
  images: readonly ShowcaseImage[]; // 为空时显示虚线占位框
  links?: readonly ShowcaseLink[];
  meta?: readonly MetaEntry[];
}

export interface ShowcaseGroup<GroupId extends string, Id extends string> {
  id: GroupId;
  barClassName: string; // 小标题左边竖条的颜色，例如 'bg-orange-400'
  items: readonly ShowcaseItem<Id>[];
}
```

- 数组顺序就是页面上的显示顺序，与现状一致。
- 外部图片（seadn.io 上的 2 张 NFT 图）的 `width` 和 `height` 在实施时实测后写死。
- 现在 `ShowcaseCard` 的 `badge` 属性没有任何地方用到，删除。

## 8. 组件

除标 🟦 的 3 个组件外，其余都是 Server Component。

| 组件 | 职责 |
|---|---|
| `site-header.tsx` | 固定顶栏：名字（h1）+ 语言切换 |
| `language-switcher.tsx` 🟦 | 见 6.5 |
| `profile-section.tsx` | 头像、社交图标、名字（h2）、所在地、职位、简介；保留空标题位置的间距 |
| `social-links.tsx` | 头像下的圆形图标按钮，数据来自 `content/contacts.ts` |
| `skills-section.tsx` | 3 张技能卡；`skill-tag.tsx` 渲染标签和图标（emoji 或图片） |
| `certificates-section.tsx` / `projects-section.tsx` | 遍历分组，交给 `category-group.tsx` |
| `category-group.tsx` | 带彩色竖条的小标题 + 卡片网格 |
| `showcase-card.tsx` | 左图右文卡片；配色映射写成完整的类名字面量 |
| `card-description.tsx` | 逐行渲染；导出纯函数 `isBulletLine(line)` 供测试 |
| `zoomable-image.tsx` 🟦 | 缩略图按钮 + 原生 `<dialog>` 大图（见第 9 节） |
| `contact-section.tsx` | 底部联系方式，数据同样来自 `content/contacts.ts`，图标颜色各自保留 |
| `site-footer.tsx` + `copyright-year.tsx` 🟦 | 年份在浏览器里取，和现在一样；如果在服务端生成，会停在构建那一年 |
| `icons/*.tsx` | Email、LinkedIn、GitHub、Discord、Location、ImagePlaceholder；装饰性图标统一加 `aria-hidden` |

文案通过 props 传入组件（例如 `dict.projects`），组件内部不自己加载字典。客户端组件只接收可序列化的 props。

## 9. 大图弹窗

- 去掉页面级的 `selectedImage` 状态和 `onPreview` 的层层传递。每个 `ZoomableImage` 自己管理一个 `<dialog>`，用 `showModal()` 打开。
- 外观保持不变：黑色 75% 遮罩，大图最大 `90vw × 80vh`，圆角加阴影，右上角圆形 ✕ 按钮；点遮罩、点图片、点 ✕ 都会关闭。
- 新增：按 Esc 关闭（原生支持）；焦点留在弹窗内，关闭后回到触发按钮；大图的 alt 改用该图片自己的 alt，原来是固定的 "Certificate Preview"。
- 大图只在打开时渲染，页面加载时不下载。
- Tailwind 4 的 preflight 会把 dialog 的 margin 重置为 0，所以需要显式写居中和尺寸样式。

## 10. 图片、样式与元数据

### 10.1 next/image

- 本地图片从 `src/assets/` 静态 import，宽高自动推断。缩略图、头像、技能图标都改用 `next/image`，通过 `style={{ width: 'auto', height: 'auto' }}` 加原有的 max 限制，保持原来的显示尺寸。
- `next.config.ts`：
  - `images.remotePatterns`：`i2.seadn.io`、`avatars.githubusercontent.com`、`cdn.prod.website-files.com`
  - `images.qualities: [75]`（Next 16 要求显式声明）
- SVG（`project-volcano.svg`）会自动 `unoptimized`，原样输出。
- 头像设置 `priority`（首屏图片）。

### 10.2 Tailwind 4

- `globals.css`：`@import "tailwindcss";`，保留原来的系统字体栈。
- 补一条基础样式，恢复按钮的手型光标：`button:not(:disabled), [role="button"]:not(:disabled) { cursor: pointer; }`。
- 类名按 v4 写法：`shadow-sm` → `shadow-xs`、`rounded` → `rounded-sm`、`flex-shrink-0` → `shrink-0`、`bg-black bg-opacity-75` → `bg-black/75`、`focus:outline-none` → `focus:outline-hidden`。`space-x-*` 改用 `gap-*`。
- 删除 `tailwind.config.js`（v4 自动检测源文件），PostCSS 改用 `postcss.config.mjs` + `@tailwindcss/postcss`，删除 autoprefixer。

### 10.3 Metadata（`generateMetadata`）

- `metadataBase`：`https://mokaiko.vercel.app`
- `title`：取自对应语言的字典 `meta.title`
- `description`：`Personal Website`（保持不变）
- `robots`：`{ index: false, follow: false }`
- `icons`：`/favicon.svg`（`image/svg+xml`）
- `alternates.languages`：`ja` → `/ja`，`en` → `/en`，`zh-CN` → `/zh`，`x-default` → `/`；`canonical` 指向当前语言的路径

## 11. 工具链

- `tsconfig.json`：`strict`、`noUncheckedIndexedAccess`、`paths: { "@/*": ["./src/*"] }`，`include` 包含 `.next/types/**/*.ts`；`next-env.d.ts` 加入 `.gitignore`
- `next.config.ts`：`typedRoutes: true` + 10.1 的 images 配置
- `eslint.config.mjs`：flat config，`eslint-config-next/core-web-vitals` + `eslint-config-next/typescript` + `eslint-config-prettier`。ESLint 10 下可能出现 peer 依赖警告，按 Next 官方说明属于已知情况。
- `.prettierrc`：`prettier-plugin-tailwindcss`，沿用现有风格（双引号、分号、尾逗号）
- `vitest.config.mts`：node 环境，支持 `@/` 别名
- `package.json` 脚本：`dev` `build` `start` `lint` `typecheck`（`tsc --noEmit`）`test`（`vitest run`）`format` `format:check`；删除 `main` 字段；补上 `description` 和 `engines`
- README（日文）：更新技术栈、目录结构、脚本，以及「项目和语言的添加方法」

## 12. 与现状的差异

都是有意为之：

1. URL 变成 `/ja` `/en` `/zh`；访问 `/` 会按 cookie 和浏览器语言跳转，不再固定显示日语。
2. `<html lang>` 按语言正确设置；手动切换的语言会被记住。
3. 大图弹窗可以按 Esc 关闭，焦点管理和 alt 更规范。
4. `hover:` 样式只在支持悬停的设备上生效（Tailwind 4 默认），手机上点完不会一直停在悬停样式。
5. 图片经过 Next 的优化（格式和尺寸），显示尺寸不变。
6. 访问 `/` 时会在 Vercel 上触发一次 proxy 函数；三个语言页面本身仍是纯静态。
7. 大图弹窗会盖住顶栏（原来顶栏在遮罩之上）。
8. Tailwind 4 的调色板改用 OKLCH，颜色在部分显示器上会有极细微的差别。

## 13. 测试与验证

**单元测试（Vitest）**

- `negotiateLocale`：cookie 优先；cookie 不合法时忽略；带 q 权重的 `Accept-Language`；`zh-TW` 和 `zh-Hans-CN` → `zh`；`en-US` → `en`；空值、格式错误、不支持的语言 → `ja`
- proxy：`/` 加 `Accept-Language: en` → 307 到 `/en`；有 cookie 时 cookie 优先；query 保留；matcher 不匹配 `/ja`、`/en/`、`/zh`、`/_next/static/x.js`、`/favicon.svg`，但匹配 `/`、`/japan`；matcher 里的语言和 `locales` 一致
- `isBulletLine`：✓ 和 ・ 开头为 true，其他为 false

**验证功能不变**

1. `npm run lint`、`typecheck`、`test`、`build` 全部通过；确认 `build` 日志里执行了类型检查，并且 3 个语言页面被标记为静态（SSG）。`/ja/foo` 这类不存在的路径返回 404。
2. 用 git worktree 把 main 的旧版本跑在 3001 端口，新版本用 `next start` 跑在 3000。在浏览器面板里，对 3 种语言 × 375 / 768 / 1280 三种宽度逐一截图对比。
3. 手动检查：语言切换（滚动位置不变、cookie 已写入）、每张图的大图弹窗（点击关闭、Esc 关闭）、所有外链地址与原来逐一一致、控制台没有报错或 hydration 警告。
4. `curl -I` 测 `/`：分别不带头、带 `Accept-Language: en-US`、带 `zh-TW`、带 cookie，确认重定向目标正确。

## 14. 实施方式

- 新分支 `refactor/typescript`，在 git worktree 中开发，main 保持不动。
- 按步骤分开提交：脚手架与工具链 → i18n 配置、协商与 proxy → 字典 → 内容数据与图片 → 组件与页面 → 删除旧代码 → README。
- 合并还是开 PR，最后由用户决定。

## 15. 风险

| 风险 | 应对 |
|---|---|
| typescript-eslint 尚不支持 TS 7 | 使用 TS 6.0.x（见修订 1）；等 typescript-eslint 支持后再单独升级 |
| 构建时可能跳过类型检查 | 检查 `build` 日志；另外单独跑 `npm run typecheck` |
| ESLint 10 的 peer 依赖警告 | 按官方说明属于已知情况；如果安装失败，退回 ESLint 9 并记录原因 |
| Tailwind 4 带来细微的视觉差异 | 按 13 节逐屏截图对比 |
| 外部图片域名变化或宽高不对 | 宽高实测后写死；remotePatterns 只放行必要的域名 |
| Vercel 项目的 Node 版本过低 | 用 `engines` 声明；部署后确认构建日志 |
