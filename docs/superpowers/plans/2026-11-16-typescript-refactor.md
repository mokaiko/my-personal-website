# 个人网站 TypeScript 重构 实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal：** 把 Next.js 12 + JS 的单文件个人网站，重构为 Next.js 16 App Router + TypeScript 6（strict）+ Tailwind 4。多语言改为按路径分（`/ja` `/en` `/zh`），用类型安全的字典实现，页面外观和交互保持不变。

**Architecture：** 三个语言页面在构建时静态生成（`app/[lang]`）；`proxy.ts` 只处理不带语言前缀的路径，并按 cookie → Accept-Language → ja 的顺序重定向。翻译（`src/i18n/dictionaries`）和与语言无关的内容数据（`src/content`）分开存放，靠 ID 联合类型对应，任何一种语言缺翻译都会编译报错。组件默认是 Server Component，只有语言切换、大图弹窗和版权年份三个组件在客户端运行。

**Tech Stack：** Next.js 16.4、React 19.3、TypeScript ~6.0.3、Tailwind CSS 4.3、ESLint 10 + eslint-config-next 16.4、Prettier 3 + prettier-plugin-tailwindcss、Vitest 5 + Vite 8、@formatjs/intl-localematcher、negotiator

**设计文档：** `docs/superpowers/specs/2026-11-16-typescript-refactor-design.md`（含修订记录）

**约定**

- `$REPO` = `/Users/mokaiko/my-apps-workspace/my-personal-website`（原 checkout，main 分支，全程不修改，用于旧版对比）
- `$W` = `$REPO/.worktrees/refactor-typescript`（新 worktree，分支 `refactor/typescript`，所有改动都在这里）
- `$SCRATCH` = `/private/tmp/claude-501/-Users-mokaiko--claude-spares-spare-6dLSI3/184cf938-24b4-491c-91d7-052336fa4ef1/scratchpad`
- 提交信息沿用仓库现有风格（英文小写、祈使句），结尾加 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`

---

## 文件结构

```
src/
  app/
    globals.css                     # Tailwind 4 入口 + 按钮光标 + 系统字体栈
    [lang]/
      layout.tsx                    # 根布局：<html lang>、generateMetadata、generateStaticParams、dynamicParams=false
      page.tsx                      # 组装各区块
  proxy.ts                          # 不带语言前缀的路径 → 重定向
  proxy.test.ts
  i18n/
    config.ts                       # locales / defaultLocale / htmlLang / localeLabels / switcherOrder / cookie
    config.test.ts
    negotiate.ts                    # negotiateLocale()
    negotiate.test.ts
    types.ts                        # Dictionary / ShowcaseText
    get-dictionary.ts               # server-only，按语言动态 import
    dictionaries/
      ja.ts en.ts zh.ts             # 由迁移脚本从旧 pages/index.js 生成
      dictionaries.test.ts
  content/
    types.ts                        # ID 联合类型、ShowcaseItem 等数据类型
    skills.ts certificates.ts projects.ts contacts.ts
  lib/
    description.ts (+ .test.ts)     # isBulletLine()
    external-link.ts (+ .test.ts)   # externalLinkProps()
    site.ts                         # SITE_URL / SITE_DESCRIPTION
  components/
    icons.tsx                       # 6 个 SVG 图标 + contactIcons
    site-header.tsx
    language-switcher.tsx           # "use client"
    profile-section.tsx
    social-links.tsx
    skills-section.tsx
    skill-tag.tsx
    showcase-section.tsx            # 证书区与项目区共用（泛型）
    showcase-card.tsx
    card-description.tsx
    zoomable-image.tsx              # "use client"
    contact-section.tsx
    site-footer.tsx
    copyright-year.tsx              # "use client"
  assets/                           # 原 public/ 下的图片（改为小写 kebab-case）
public/favicon.svg
```

删除：`pages/`、`styles/`、`tailwind.config.js`、`postcss.config.js`，以及 `public/` 下除 `favicon.svg` 以外的所有文件（移到 `src/assets/`）。

---

### Task 0：创建 worktree，提交文档

**Files：** 移动 `$REPO/docs/superpowers/**` → `$W/docs/superpowers/**`

- [ ] **Step 1：创建 worktree（不改动 main 的已跟踪文件）**

```bash
cd /Users/mokaiko/my-apps-workspace/my-personal-website
echo ".worktrees/" >> .git/info/exclude
git worktree add .worktrees/refactor-typescript -b refactor/typescript
```

Expected：`Preparing worktree (new branch 'refactor/typescript')`

- [ ] **Step 2：把尚未提交的 spec 和 plan 移进 worktree**

```bash
cd /Users/mokaiko/my-apps-workspace/my-personal-website
mkdir -p .worktrees/refactor-typescript/docs/superpowers
mv docs/superpowers/specs docs/superpowers/plans .worktrees/refactor-typescript/docs/superpowers/
rmdir docs/superpowers docs
git status --short
```

Expected：`git status --short` 输出为空（main 保持干净）。

- [ ] **Step 3：提交**

```bash
cd /Users/mokaiko/my-apps-workspace/my-personal-website/.worktrees/refactor-typescript
git add docs
git commit -m "add TypeScript refactor design and plan

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 1：工具链（依赖与配置）

**Files：**
- Modify：`package.json`、`package-lock.json`、`.gitignore`
- Create：`tsconfig.json`、`next.config.ts`、`postcss.config.mjs`、`eslint.config.mjs`、`.prettierrc.json`、`.prettierignore`、`vitest.config.mts`
- Delete：`postcss.config.js`、`tailwind.config.js`

- [ ] **Step 1：替换依赖**

```bash
cd /Users/mokaiko/my-apps-workspace/my-personal-website/.worktrees/refactor-typescript
npm uninstall next react react-dom autoprefixer eslint eslint-config-next postcss tailwindcss
npm install next@^16.4.6 react@^19.3.1 react-dom@^19.3.1 server-only@^0.0.1 @formatjs/intl-localematcher@^0.10.1 negotiator@^1.1.0
npm install -D typescript@~6.0.3 @types/node@^24 @types/react@^19.3.0 @types/react-dom@^19.3.0 @types/negotiator@^0.6.5 tailwindcss@^4.3.5 @tailwindcss/postcss@^4.3.5 eslint@^10.15.0 eslint-config-next@^16.4.6 eslint-config-prettier@^10.1.8 prettier@^3.10.1 prettier-plugin-tailwindcss@^0.8.1 vitest@^5.1.0 vite@^8.3.8
```

Expected：安装成功。ESLint 10 可能出现 peer 依赖**警告**，属于官方说明过的已知情况，可以忽略。

**如果第三条命令因 `ERESOLVE` 失败：** 把 `eslint@^10.15.0` 换成 `eslint@^9`，重新执行这一条，并在最后的汇报里注明原因。

- [ ] **Step 2：更新 package.json 字段与脚本**

```bash
npm pkg delete main keywords
npm pkg set version="2.0.0" description="Mo Kaiko's personal website" engines.node=">=22.13"
npm pkg set scripts.dev="next dev" scripts.build="next build" scripts.start="next start" scripts.lint="eslint ." scripts.typecheck="next typegen && tsc --noEmit" scripts.test="vitest run" scripts.test:watch="vitest" scripts.format="prettier --write ." scripts.format:check="prettier --check ."
```

- [ ] **Step 3：写 `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "types": ["node"],
    "skipLibCheck": true,
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    "**/*.mts",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts"
  ],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4：写 `next.config.ts`**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  images: {
    // 只有 seadn.io 上的 NFT 图片走图片优化；其他远程小图标用 unoptimized 直出
    remotePatterns: [
      { protocol: "https", hostname: "i2.seadn.io", port: "", pathname: "/**", search: "?w=1000" },
    ],
  },
};

export default nextConfig;
```

- [ ] **Step 5：写 `postcss.config.mjs`，删除旧配置**

```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

```bash
git rm -q postcss.config.js tailwind.config.js
```

- [ ] **Step 6：写 `eslint.config.mjs`**

```js
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
```

- [ ] **Step 7：写 Prettier 配置**

`.prettierrc.json`：

```json
{
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "./src/app/globals.css"
}
```

`.prettierignore`：

```
.next
node_modules
package-lock.json
public
docs
next-env.d.ts
```

- [ ] **Step 8：写 `vitest.config.mts`**

```ts
import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
```

- [ ] **Step 9：更新 `.gitignore`**

```bash
printf '\n# TypeScript\nnext-env.d.ts\n*.tsbuildinfo\n' >> .gitignore
```

- [ ] **Step 10：确认工具版本**

```bash
npx tsc -v && npx eslint --version && npx vitest --version && npx next --version
```

Expected：`Version 6.0.x` / `v10.x`（或回退后的 v9.x）/ `vitest/5.x` / `Next.js v16.4.x`

- [ ] **Step 11：提交**

```bash
git add -A
git commit -m "set up Next 16, TypeScript, Tailwind 4, ESLint, Prettier and Vitest

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2：语言配置与协商（TDD）

**Files：**
- Create：`src/i18n/config.ts`、`src/i18n/config.test.ts`、`src/i18n/negotiate.ts`、`src/i18n/negotiate.test.ts`

- [ ] **Step 1：先写测试 `src/i18n/config.test.ts`**

```ts
import { describe, expect, it } from "vitest";

import { isLocale, locales, switcherOrder } from "./config";

describe("isLocale", () => {
  it.each(["ja", "en", "zh"])("accepts %s", (value) => {
    expect(isLocale(value)).toBe(true);
  });

  it.each(["fr", "zh-CN", "JA", "", undefined, null])("rejects %s", (value) => {
    expect(isLocale(value)).toBe(false);
  });
});

describe("switcherOrder", () => {
  it("lists every locale exactly once", () => {
    expect([...switcherOrder].sort()).toEqual([...locales].sort());
  });
});
```

- [ ] **Step 2：写测试 `src/i18n/negotiate.test.ts`**

```ts
import { describe, expect, it } from "vitest";

import { negotiateLocale } from "./negotiate";

describe("negotiateLocale", () => {
  it("prefers a valid locale cookie over Accept-Language", () => {
    expect(negotiateLocale({ cookie: "zh", acceptLanguage: "en-US,en;q=0.9" })).toBe("zh");
  });

  it("ignores an unsupported cookie value", () => {
    expect(negotiateLocale({ cookie: "fr", acceptLanguage: "en-US" })).toBe("en");
  });

  it.each([
    ["en-US,en;q=0.9", "en"],
    ["ja-JP", "ja"],
    ["zh-CN,zh;q=0.9", "zh"],
    ["zh-TW", "zh"],
    ["zh-Hant-HK", "zh"],
    ["fr-FR,en;q=0.5", "en"],
    ["en;q=0.3,ja;q=0.8", "ja"],
  ])("maps Accept-Language %s to %s", (header, expected) => {
    expect(negotiateLocale({ acceptLanguage: header })).toBe(expected);
  });

  it.each([undefined, null, "", "*", "fr-FR,de;q=0.8", "@@invalid@@"])(
    "falls back to ja for %s",
    (header) => {
      expect(negotiateLocale({ acceptLanguage: header })).toBe("ja");
    },
  );
});
```

- [ ] **Step 3：运行，确认失败**

Run：`npx vitest run src/i18n`
Expected：FAIL，报错找不到 `./config` 和 `./negotiate`。

- [ ] **Step 4：实现 `src/i18n/config.ts`**

```ts
export const locales = ["ja", "en", "zh"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ja";

/** BCP 47 tags for <html lang> and hreflang. */
export const htmlLang: Record<Locale, string> = {
  ja: "ja",
  en: "en",
  zh: "zh-CN",
};

/** Text on the language switcher buttons. */
export const localeLabels: Record<Locale, string> = {
  en: "EN",
  zh: "中文",
  ja: "日本語",
};

/** Button order in the switcher; independent of the order of `locales`. */
export const switcherOrder: readonly Locale[] = ["en", "zh", "ja"];

export const LOCALE_COOKIE = "NEXT_LOCALE";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: string | null | undefined): value is Locale {
  return value != null && (locales as readonly string[]).includes(value);
}
```

- [ ] **Step 5：实现 `src/i18n/negotiate.ts`**

```ts
import { match } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";

import { defaultLocale, isLocale, locales, type Locale } from "./config";

interface NegotiateInput {
  cookie?: string | null;
  acceptLanguage?: string | null;
}

/** Picks the locale for a request: valid cookie → Accept-Language → default. Never throws. */
export function negotiateLocale({ cookie, acceptLanguage }: NegotiateInput): Locale {
  if (isLocale(cookie)) return cookie;
  if (!acceptLanguage) return defaultLocale;

  const requested = new Negotiator({
    headers: { "accept-language": acceptLanguage },
  }).languages();

  try {
    // "lookup" truncates tags per RFC 4647: zh-Hant-TW → zh-Hant → zh
    const matched = match(requested, locales, defaultLocale, { algorithm: "lookup" });
    return isLocale(matched) ? matched : defaultLocale;
  } catch {
    // Intl.getCanonicalLocales throws on malformed tags such as "*"
    return defaultLocale;
  }
}
```

- [ ] **Step 6：运行，确认通过**

Run：`npx vitest run src/i18n`
Expected：PASS（2 个文件，全部用例通过）。

**如果 `zh-TW` 或 `zh-Hant-HK` 的用例失败：** 打印 `new Negotiator({ headers: { "accept-language": "zh-TW" } }).languages()` 的结果排查。不要改测试的预期值，规格要求繁体中文落到 `zh`。

- [ ] **Step 7：提交**

```bash
git add src/i18n
git commit -m "add locale config and Accept-Language negotiation

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3：proxy（TDD）

**Files：**
- Create：`src/proxy.ts`、`src/proxy.test.ts`

- [ ] **Step 1：先写测试 `src/proxy.test.ts`**

```ts
import { getRedirectUrl, unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { locales } from "@/i18n/config";

import { config, proxy } from "./proxy";

const BASE = "https://example.com";

function request(path: string, headers: Record<string, string> = {}) {
  return new NextRequest(new URL(path, BASE), { headers });
}

describe("proxy redirect", () => {
  it("redirects / to the Accept-Language match with 307", () => {
    const response = proxy(request("/", { "accept-language": "en-US,en;q=0.9" }));
    expect(response.status).toBe(307);
    expect(getRedirectUrl(response)).toBe(`${BASE}/en`);
  });

  it("prefers the locale cookie", () => {
    const response = proxy(request("/", { "accept-language": "en-US", cookie: "NEXT_LOCALE=zh" }));
    expect(getRedirectUrl(response)).toBe(`${BASE}/zh`);
  });

  it("falls back to ja without any hints", () => {
    expect(getRedirectUrl(proxy(request("/")))).toBe(`${BASE}/ja`);
  });

  it("keeps the rest of the path and the query string", () => {
    const response = proxy(request("/foo?x=1", { "accept-language": "en" }));
    expect(getRedirectUrl(response)).toBe(`${BASE}/en/foo?x=1`);
  });
});

describe("proxy matcher", () => {
  const matches = (url: string) => unstable_doesMiddlewareMatch({ config, url });

  it.each(["/", "/foo", "/japan", "/english/page"])("runs for %s", (url) => {
    expect(matches(url)).toBe(true);
  });

  it.each(["/_next/static/chunk.js", "/_next/image", "/favicon.svg", "/api/hello"])(
    "skips %s",
    (url) => {
      expect(matches(url)).toBe(false);
    },
  );

  // 保证 matcher 正则里写死的语言列表和 config.ts 一致
  it.each(locales.flatMap((locale) => [`/${locale}`, `/${locale}/`, `/${locale}/anything`]))(
    "skips locale path %s",
    (url) => {
      expect(matches(url)).toBe(false);
    },
  );
});
```

- [ ] **Step 2：运行，确认失败**

Run：`npx vitest run src/proxy.test.ts`
Expected：FAIL，找不到 `./proxy`。

- [ ] **Step 3：实现 `src/proxy.ts`**

```ts
import { NextResponse, type NextRequest } from "next/server";

import { LOCALE_COOKIE } from "@/i18n/config";
import { negotiateLocale } from "@/i18n/negotiate";

/**
 * Redirects paths without a locale prefix (e.g. "/") to the best locale:
 * NEXT_LOCALE cookie → Accept-Language → ja.
 * Locale-prefixed pages never reach this function (see `config.matcher`), so they stay fully static.
 * The cookie is written by the language switcher on click, not here: Link prefetches pass
 * through the proxy and would otherwise overwrite it.
 */
export function proxy(request: NextRequest) {
  const locale = negotiateLocale({
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    acceptLanguage: request.headers.get("accept-language"),
  });

  const url = request.nextUrl.clone();
  url.pathname = url.pathname === "/" ? `/${locale}` : `/${locale}${url.pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: [
    // Everything except Next internals, API routes, files with an extension and locale-prefixed paths.
    // The locale list must match `locales` in src/i18n/config.ts (enforced by proxy.test.ts).
    "/((?!_next/|_vercel/|api/|(?:ja|en|zh)(?:/|$)|.*\\..*).*)",
  ],
};
```

- [ ] **Step 4：运行，确认通过**

Run：`npx vitest run src/proxy.test.ts`
Expected：PASS。

- [ ] **Step 5：提交**

```bash
git add src/proxy.ts src/proxy.test.ts
git commit -m "redirect unprefixed paths to the negotiated locale

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4：工具函数（TDD）

**Files：**
- Create：`src/lib/description.ts`、`src/lib/description.test.ts`、`src/lib/external-link.ts`、`src/lib/external-link.test.ts`、`src/lib/site.ts`

- [ ] **Step 1：先写测试**

`src/lib/description.test.ts`：

```ts
import { describe, expect, it } from "vitest";

import { isBulletLine } from "./description";

describe("isBulletLine", () => {
  it.each(["✓ EVM architecture and fundamentals", "・Upgradable (UUPS pattern)", "✓"])(
    "treats %s as a bullet",
    (line) => {
      expect(isBulletLine(line)).toBe(true);
    },
  );

  it.each(["Security systems:", "🎓 ETHDenver × Encode Club", "", " ✓ leading space"])(
    "treats %s as plain text",
    (line) => {
      expect(isBulletLine(line)).toBe(false);
    },
  );
});
```

`src/lib/external-link.test.ts`：

```ts
import { describe, expect, it } from "vitest";

import { externalLinkProps } from "./external-link";

describe("externalLinkProps", () => {
  it.each(["https://github.com/mokaiko/", "http://example.com"])("opens %s in a new tab", (href) => {
    expect(externalLinkProps(href)).toEqual({ target: "_blank", rel: "noopener noreferrer" });
  });

  it.each(["mailto:someone@example.com", "/ja", "#top"])("keeps %s in the same tab", (href) => {
    expect(externalLinkProps(href)).toEqual({});
  });
});
```

- [ ] **Step 2：运行，确认失败**

Run：`npx vitest run src/lib`
Expected：FAIL，找不到模块。

- [ ] **Step 3：实现**

`src/lib/description.ts`：

```ts
const BULLET_PREFIX = /^[✓・]/;

/** Description lines starting with ✓ or ・ are bullets and get a hanging indent. */
export function isBulletLine(line: string): boolean {
  return BULLET_PREFIX.test(line);
}
```

`src/lib/external-link.ts`：

```ts
const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Links that leave the site open in a new tab without exposing window.opener or the referrer. */
export function externalLinkProps(href: string): Partial<typeof NEW_TAB> {
  return /^https?:\/\//i.test(href) ? NEW_TAB : {};
}
```

`src/lib/site.ts`：

```ts
export const SITE_URL = "https://mokaiko.vercel.app";
export const SITE_DESCRIPTION = "Personal Website";
```

- [ ] **Step 4：运行，确认通过**

Run：`npx vitest run src/lib`
Expected：PASS。

- [ ] **Step 5：提交**

```bash
git add src/lib
git commit -m "add description and external link helpers

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5：数据类型与字典接口

**Files：**
- Create：`src/content/types.ts`、`src/i18n/types.ts`

- [ ] **Step 1：写 `src/content/types.ts`**

```ts
import type { StaticImageData } from "next/image";

export type SkillGroupId = "llm" | "tools" | "ml";
export type CertificateGroupId = "ai" | "nft";
export type CertificateId =
  | "claudeCode101"
  | "aiCapabilities"
  | "alchemyU"
  | "encode"
  | "ethereum10Years";
export type ProjectGroupId = "edu" | "life" | "web3";
export type ProjectId =
  | "nyushi"
  | "firstra"
  | "integralPractice"
  | "tokyoChinese"
  | "nitchuGakuin"
  | "volcano"
  | "apollo"
  | "hashtag"
  | "cryptoTrends";
export type ActionId =
  | "viewNft"
  | "verifyTransaction"
  | "viewProject"
  | "viewWebsite"
  | "viewIntroVideo";
export type MetaLabel = "issuer" | "issuedAt" | "owner" | "contract" | "network";
export type ContactId = "email" | "linkedin" | "github" | "discord";

/** Card color scheme; the class names live in components/showcase-card.tsx. */
export type Accent = "orange" | "blue" | "rose" | "emerald" | "violet";

/** A static import, or a remote URL with its intrinsic size. */
export type ImageSource = Pick<StaticImageData, "src" | "width" | "height">;

export interface ShowcaseImage {
  readonly source: ImageSource;
  readonly alt: string;
}

/** Either a translated action label or fixed text such as "GitHub". */
export type LinkLabel = { readonly action: ActionId } | { readonly text: string };

export interface ShowcaseLink {
  readonly href: string;
  readonly label: LinkLabel;
  readonly primary?: boolean;
}

export interface MetaEntry {
  readonly label: MetaLabel;
  readonly value: string;
}

export interface ShowcaseItem<Id extends string> {
  readonly id: Id;
  readonly accent: Accent;
  /** An empty array renders a dashed placeholder. */
  readonly images: readonly ShowcaseImage[];
  readonly links?: readonly ShowcaseLink[];
  readonly meta?: readonly MetaEntry[];
}

export interface ShowcaseGroup<GroupId extends string, Id extends string> {
  readonly id: GroupId;
  /** Tailwind background class for the bar next to the group title. */
  readonly barClassName: string;
  readonly items: readonly ShowcaseItem<Id>[];
}

export type SkillIcon =
  | { readonly kind: "emoji"; readonly value: string }
  | { readonly kind: "image"; readonly source: ImageSource; readonly unoptimized?: boolean };

export interface SkillTag {
  readonly name: string;
  readonly icon: SkillIcon;
}

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly tags: readonly SkillTag[];
}

export interface Contact {
  readonly id: ContactId;
  readonly label: string;
  readonly href: string;
}
```

- [ ] **Step 2：写 `src/i18n/types.ts`**

```ts
import type {
  ActionId,
  CertificateGroupId,
  CertificateId,
  MetaLabel,
  ProjectGroupId,
  ProjectId,
  SkillGroupId,
} from "@/content/types";

export interface ShowcaseText {
  readonly title: string;
  /** One entry per rendered line; lines starting with ✓ or ・ get a hanging indent. */
  readonly description: readonly string[];
}

export interface Dictionary {
  readonly meta: { readonly title: string };
  readonly profile: {
    readonly name: string;
    readonly location: string;
    readonly position: string;
    readonly positionSub: string;
    readonly bio: string;
  };
  readonly skills: {
    readonly heading: string;
    readonly groups: Readonly<Record<SkillGroupId, string>>;
  };
  readonly certificates: {
    readonly heading: string;
    readonly groups: Readonly<Record<CertificateGroupId, string>>;
    readonly items: Readonly<Record<CertificateId, ShowcaseText>>;
  };
  readonly projects: {
    readonly heading: string;
    readonly groups: Readonly<Record<ProjectGroupId, string>>;
    readonly items: Readonly<Record<ProjectId, ShowcaseText>>;
  };
  readonly metaLabels: Readonly<Record<MetaLabel, string>>;
  readonly actions: Readonly<Record<ActionId, string>>;
  readonly contact: { readonly heading: string };
  /** Accessible labels that are not visible text. */
  readonly ui: { readonly languageSwitcher: string; readonly close: string };
}
```

- [ ] **Step 3：类型检查**

Run：`npx next typegen && npx tsc --noEmit`
Expected：无输出，退出码 0。`next typegen` 会生成 `next-env.d.ts`（已在 .gitignore 中）。

- [ ] **Step 4：提交**

```bash
git add src/content/types.ts src/i18n/types.ts
git commit -m "define content and dictionary types

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6：迁移字典（脚本生成，保证文字一字不差）

**Files：**
- Create：`src/i18n/dictionaries/ja.ts`、`en.ts`、`zh.ts`（由脚本生成）、`src/i18n/dictionaries/dictionaries.test.ts`
- 临时文件（不提交）：`$SCRATCH/migrate-dictionaries.mjs`

- [ ] **Step 1：写迁移脚本 `$SCRATCH/migrate-dictionaries.mjs`**

```js
// One-off: extract the `content` object from the old pages/index.js and emit typed dictionaries.
// Usage: node migrate-dictionaries.mjs <path/to/pages/index.js> <out-dir>
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

const [sourcePath, outDir] = process.argv.slice(2);
if (!sourcePath || !outDir) {
  throw new Error("usage: node migrate-dictionaries.mjs <index.js> <out-dir>");
}

const source = readFileSync(sourcePath, "utf8");
const startMarker = "const content = ";
const endMarker = "\n  const currentContent";
const start = source.indexOf(startMarker);
const end = source.indexOf(endMarker);
if (start === -1 || end === -1) throw new Error("content object markers not found");

// The literal is plain data: strings, arrays and template literals without ${} expressions.
const literal = source.slice(start + startMarker.length, end).trim().replace(/;$/, "");
const content = vm.runInNewContext(`(${literal})`, Object.create(null));

const lines = (text) =>
  text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const ui = {
  ja: { languageSwitcher: "言語", close: "閉じる" },
  en: { languageSwitcher: "Language", close: "Close" },
  zh: { languageSwitcher: "语言", close: "关闭" },
};

function toDictionary(c, locale) {
  const showcase = (key) => ({ title: c[`${key}_title`], description: lines(c[`${key}_desc`]) });
  return {
    meta: { title: c.title },
    profile: {
      name: c.name,
      location: c.location,
      position: c.position,
      positionSub: c.positionSub,
      bio: c.aboutText,
    },
    skills: {
      heading: c.aiSkills,
      groups: { llm: c.aiSkills_llm_title, tools: c.aiSkills_tools_title, ml: c.aiSkills_ml_title },
    },
    certificates: {
      heading: c.certificate,
      groups: { ai: c.aiCert_group, nft: c.nftCert_group },
      items: {
        claudeCode101: showcase("aiCert_claudecode"),
        aiCapabilities: showcase("aiCert_aiCapabilities"),
        alchemyU: showcase("nft_alchemyU"),
        encode: showcase("nft_encode"),
        ethereum10Years: showcase("nft_10years"),
      },
    },
    projects: {
      heading: c.projects,
      groups: { edu: c.project_group_edu, life: c.project_group_life, web3: c.project_group_web3 },
      items: {
        nyushi: showcase("project_nyushi"),
        firstra: showcase("project_firstra"),
        integralPractice: showcase("project_integral"),
        tokyoChinese: showcase("project_chinese_restaurant_in_tokyo"),
        nitchuGakuin: showcase("project_nitchugakuin"),
        volcano: showcase("project_volcano"),
        apollo: showcase("project_apollo"),
        hashtag: showcase("project_hashtag"),
        cryptoTrends: showcase("project_cryptotrends"),
      },
    },
    metaLabels: {
      issuer: c.aiCert_issuer,
      issuedAt: c.aiCert_issuedAt,
      owner: c.ownerAddress,
      contract: c.contractAddress,
      network: c.network,
    },
    actions: {
      viewNft: c.viewNFT,
      verifyTransaction: c.transaction,
      viewProject: c.viewProject,
      viewWebsite: c.viewWebsite,
      viewIntroVideo: c.viewIntrodactionVideo,
    },
    contact: { heading: c.contact },
    ui: ui[locale],
  };
}

function assertComplete(value, path) {
  if (value === undefined || value === null || value === "") {
    throw new Error(`missing value at ${path}`);
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertComplete(item, `${path}[${index}]`));
  } else if (typeof value === "object") {
    for (const [key, item] of Object.entries(value)) assertComplete(item, `${path}.${key}`);
  }
}

for (const locale of ["ja", "en", "zh"]) {
  const original = content[locale];
  if (!original) throw new Error(`locale ${locale} missing`);

  const used = new Set();
  const tracked = new Proxy(original, {
    get(target, key) {
      used.add(key);
      return target[key];
    },
  });

  const dictionary = toDictionary(tracked, locale);
  assertComplete(dictionary, locale);

  const unused = Object.keys(original).filter((key) => !used.has(key));
  console.log(`${locale}: unused keys -> ${unused.join(", ")}`);

  const body =
    `import type { Dictionary } from "../types";\n\n` +
    `export const ${locale} = ${JSON.stringify(dictionary, null, 2)} satisfies Dictionary;\n`;
  writeFileSync(join(outDir, `${locale}.ts`), body);
}
```

- [ ] **Step 2：运行脚本**

```bash
cd /Users/mokaiko/my-apps-workspace/my-personal-website/.worktrees/refactor-typescript
mkdir -p src/i18n/dictionaries
node /private/tmp/claude-501/-Users-mokaiko--claude-spares-spare-6dLSI3/184cf938-24b4-491c-91d7-052336fa4ef1/scratchpad/migrate-dictionaries.mjs pages/index.js src/i18n/dictionaries
npx prettier --write src/i18n/dictionaries
```

Expected：三种语言都输出 `unused keys -> about, aiSkills_llm_tags, aiSkills_tools_tags, aiSkills_ml_tags`（这四个是有意不迁移的：`about` 没有被用到，技能标签移到 `content/skills.ts`）。如果多出别的 key，说明有文案漏迁移，先停下排查。

- [ ] **Step 3：写测试 `src/i18n/dictionaries/dictionaries.test.ts`**

```ts
import { describe, expect, it } from "vitest";

import type { Dictionary } from "../types";
import { en } from "./en";
import { ja } from "./ja";
import { zh } from "./zh";

const dictionaries: Record<string, Dictionary> = { ja, en, zh };

describe.each(Object.entries(dictionaries))("%s dictionary", (_locale, dict) => {
  const items = [...Object.values(dict.certificates.items), ...Object.values(dict.projects.items)];

  it("has trimmed, non-empty description lines", () => {
    for (const { description } of items) {
      expect(description.length).toBeGreaterThan(0);
      for (const line of description) {
        expect(line).toBe(line.trim());
        expect(line).not.toBe("");
      }
    }
  });
});

describe("migrated text", () => {
  it("keeps known strings intact", () => {
    expect(ja.profile.name).toBe("モウ カイコウ");
    expect(en.meta.title).toBe("Mo Kaiko's Personal Website");
    expect(en.projects.items.apollo.description).toContain("Security systems:");
    expect(zh.certificates.items.encode.description[0]).toBe(
      "🎓 ETHDenver × Encode Club Solidity 训练营第一期毕业认证",
    );
    expect(ja.projects.items.tokyoChinese.title).toBe("ぽーたぶる中国料理");
  });
});
```

- [ ] **Step 4：运行测试与类型检查**

Run：`npx vitest run src/i18n/dictionaries && npx tsc --noEmit`
Expected：PASS；tsc 无输出。`satisfies Dictionary` 能通过，说明三种语言的结构完整。

- [ ] **Step 5：提交**

```bash
git add src/i18n/dictionaries
git commit -m "migrate translations into typed dictionaries

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7：图片与内容数据

**Files：**
- Move：`public/*`（favicon.svg 除外）→ `src/assets/`
- Create：`src/content/skills.ts`、`src/content/certificates.ts`、`src/content/projects.ts`、`src/content/contacts.ts`

- [ ] **Step 1：移动并重命名图片**

```bash
mkdir -p src/assets
git mv public/me.PNG src/assets/me.png
git mv public/AlchemyU_Certificate.png src/assets/alchemy-u-certificate.png
git mv public/AlchemyU_NFT.webp src/assets/alchemy-u-nft.webp
git mv public/ClaudeAcademy_AI_Capabilities.png src/assets/claude-academy-ai-capabilities.png
git mv public/ClaudeAcademy_ClaudeCode101.png src/assets/claude-academy-claude-code-101.png
git mv public/deepseek-harness.png src/assets/deepseek-harness.png
git mv public/project-apollo.webp public/project-cryptotrends.webp public/project-firstra.webp public/project-hashtag.webp public/project-integral-practice.webp public/project-nitchu-gakuin.webp public/project-nyushi.webp public/project-tokyo-chinese.webp public/project-volcano.svg src/assets/
ls public
```

Expected：`public` 下只剩 `favicon.svg`。

- [ ] **Step 2：写 `src/content/skills.ts`**

```ts
import deepseekHarness from "@/assets/deepseek-harness.png";

import type { SkillGroup, SkillIcon } from "./types";

/** Third-party favicons shown at 16px are served as-is; optimizing them gains nothing. */
function remoteIcon(src: string): SkillIcon {
  return { kind: "image", source: { src, width: 16, height: 16 }, unoptimized: true };
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "llm",
    tags: [
      { name: "Claude API / OpenAI API", icon: { kind: "emoji", value: "🔌" } },
      { name: "Agent / Tool Use", icon: { kind: "emoji", value: "🤖" } },
      { name: "Prompt Engineering", icon: { kind: "emoji", value: "✨" } },
    ],
  },
  {
    id: "tools",
    tags: [
      {
        name: "Claude Code",
        icon: remoteIcon(
          "https://cdn.prod.website-files.com/6889473510b50328dbb70ae6/689f4a9aff1f63fde75cf733_favicon.png",
        ),
      },
      {
        name: "Codex",
        icon: remoteIcon("https://avatars.githubusercontent.com/u/14957082?s=48&v=4"),
      },
      {
        name: "OpenCode",
        icon: remoteIcon("https://avatars.githubusercontent.com/in/1549082?v=4&size=40"),
      },
      { name: "DeepSeek Harness", icon: { kind: "image", source: deepseekHarness } },
    ],
  },
  {
    id: "ml",
    tags: [{ name: "Machine Learning", icon: { kind: "emoji", value: "🧠" } }],
  },
];
```

- [ ] **Step 3：写 `src/content/certificates.ts`**

```ts
import alchemyUCertificate from "@/assets/alchemy-u-certificate.png";
import alchemyUNft from "@/assets/alchemy-u-nft.webp";
import claudeAcademyAiCapabilities from "@/assets/claude-academy-ai-capabilities.png";
import claudeAcademyClaudeCode101 from "@/assets/claude-academy-claude-code-101.png";

import type { CertificateGroupId, CertificateId, ShowcaseGroup } from "./types";

export const certificateGroups: readonly ShowcaseGroup<CertificateGroupId, CertificateId>[] = [
  {
    id: "ai",
    barClassName: "bg-orange-400",
    items: [
      {
        id: "claudeCode101",
        accent: "orange",
        images: [
          {
            source: claudeAcademyClaudeCode101,
            alt: "Claude Academy - Claude Code 101 Course Completion Badge",
          },
        ],
        meta: [
          { label: "issuer", value: "Claude Academy" },
          { label: "issuedAt", value: "2026-08-26" },
        ],
      },
      {
        id: "aiCapabilities",
        accent: "orange",
        images: [
          {
            source: claudeAcademyAiCapabilities,
            alt: "Claude Academy - AI Capabilities and Limitations Course Completion Badge",
          },
        ],
        meta: [
          { label: "issuer", value: "Claude Academy" },
          { label: "issuedAt", value: "2026-08-27" },
        ],
      },
    ],
  },
  {
    id: "nft",
    barClassName: "bg-blue-400",
    items: [
      {
        id: "alchemyU",
        accent: "blue",
        images: [
          { source: alchemyUCertificate, alt: "Alchemy University EVM Chain Certification" },
          { source: alchemyUNft, alt: "Alchemy University EVM Chain Certification NFT" },
        ],
        links: [
          {
            href: "https://opensea.io/item/shape/0xcbe9500ef4f760d05d70381ccdf0169470b137de/23",
            label: { action: "viewNft" },
            primary: true,
          },
          {
            href: "https://shapescan.xyz/token/0xCBE9500Ef4F760d05D70381cCDF0169470b137DE/instance/23",
            label: { action: "verifyTransaction" },
          },
        ],
        meta: [
          { label: "owner", value: "0x34F3...3612" },
          { label: "contract", value: "0xCBE95...37DE" },
          { label: "network", value: "Shape Network" },
        ],
      },
      {
        id: "encode",
        accent: "blue",
        images: [
          {
            source: {
              src: "https://i2.seadn.io/polygon/0xdbf2138593aec61d55d86e80b8ed86d7b9ba51f5/8516d699437d9155e2639696991b9b/da8516d699437d9155e2639696991b9b.jpeg?w=1000",
              width: 1000,
              height: 1000,
            },
            alt: "Encode Graduate Certificate NFT",
          },
        ],
        links: [
          {
            href: "https://opensea.io/item/polygon/0xdbf2138593aec61d55d86e80b8ed86d7b9ba51f5/1371",
            label: { action: "viewNft" },
            primary: true,
          },
          {
            href: "https://polygonscan.com/nft/0xdbf2138593aec61d55d86e80b8ed86d7b9ba51f5/1371",
            label: { action: "verifyTransaction" },
          },
        ],
        meta: [
          { label: "owner", value: "0x3a9E...10c1" },
          { label: "contract", value: "0xdBf2...51F5" },
          { label: "network", value: "Polygon Network" },
        ],
      },
      {
        id: "ethereum10Years",
        accent: "blue",
        images: [
          {
            source: {
              src: "https://i2.seadn.io/ethereum/0x26d85a13212433fe6a8381969c2b0db390a0b0ae/8497cf59a89f826df103db2bae50d4/3f8497cf59a89f826df103db2bae50d4.png?w=1000",
              width: 1000,
              height: 1000,
            },
            alt: "Ten Years Of Ethereum NFT",
          },
        ],
        links: [
          {
            href: "https://opensea.io/item/ethereum/0x26d85a13212433fe6a8381969c2b0db390a0b0ae/602055",
            label: { action: "viewNft" },
            primary: true,
          },
          {
            href: "https://etherscan.io/tx/0x6480ff81bc14a6bc1ebfec07b4640eac839789b8636057b9189388cddc2c0fa7",
            label: { action: "verifyTransaction" },
          },
        ],
        meta: [
          { label: "owner", value: "0x3a9E...10c1" },
          { label: "contract", value: "0x26D8...B0ae" },
          { label: "network", value: "Ethereum Mainnet" },
        ],
      },
    ],
  },
];
```

- [ ] **Step 4：写 `src/content/projects.ts`**

```ts
import type { StaticImageData } from "next/image";

import apollo from "@/assets/project-apollo.webp";
import cryptoTrends from "@/assets/project-cryptotrends.webp";
import firstra from "@/assets/project-firstra.webp";
import hashtag from "@/assets/project-hashtag.webp";
import integralPractice from "@/assets/project-integral-practice.webp";
import nitchuGakuin from "@/assets/project-nitchu-gakuin.webp";
import nyushi from "@/assets/project-nyushi.webp";
import tokyoChinese from "@/assets/project-tokyo-chinese.webp";
import volcanoSvg from "@/assets/project-volcano.svg";

import type { ProjectGroupId, ProjectId, ShowcaseGroup } from "./types";

// next-env 把 *.svg 声明为 any，这里收窄成 Next 实际返回的 StaticImageData
const volcano = volcanoSvg as StaticImageData;

export const projectGroups: readonly ShowcaseGroup<ProjectGroupId, ProjectId>[] = [
  {
    id: "edu",
    barClassName: "bg-rose-400",
    items: [
      {
        id: "nyushi",
        accent: "rose",
        images: [{ source: nyushi, alt: "Graduate Entrance Exam Prep - AI study platform" }],
        links: [
          { href: "https://nyushi-taisaku.vercel.app/", label: { action: "viewWebsite" }, primary: true },
        ],
      },
      {
        id: "firstra",
        accent: "rose",
        images: [{ source: firstra, alt: "Firstra - learning and task management app" }],
        links: [
          {
            href: "https://apps.apple.com/jp/app/firstra/id6773582786",
            label: { text: "App Store" },
            primary: true,
          },
          { href: "https://firstra.vercel.app/", label: { action: "viewWebsite" } },
        ],
      },
      {
        id: "integralPractice",
        accent: "rose",
        images: [{ source: integralPractice, alt: "Integral Practice - integral calculus drill app" }],
        links: [
          {
            href: "https://apps.apple.com/jp/app/%E7%A9%8D%E5%88%86%E5%AE%9F%E8%B7%B5%E6%BC%94%E7%BF%92/id6818971016",
            label: { text: "App Store" },
            primary: true,
          },
        ],
      },
    ],
  },
  {
    id: "life",
    barClassName: "bg-emerald-400",
    items: [
      {
        id: "tokyoChinese",
        accent: "emerald",
        images: [{ source: tokyoChinese, alt: "Tokyo Delicious Chinese Cuisine Complete Guide" }],
        links: [
          {
            href: "https://chinese-restaurants-in-tokyo.vercel.app/",
            label: { action: "viewWebsite" },
            primary: true,
          },
        ],
      },
    ],
  },
  {
    id: "web3",
    barClassName: "bg-violet-400",
    items: [
      {
        id: "nitchuGakuin",
        accent: "violet",
        images: [{ source: nitchuGakuin, alt: "Nitchu Gakuin Digital Collections" }],
        links: [
          {
            href: "https://nitchu-gakuin-collections-frontend.vercel.app/",
            label: { action: "viewWebsite" },
            primary: true,
          },
          { href: "https://github.com/mokaiko/nitchu-gakuin-collections", label: { text: "GitHub" } },
          {
            href: "https://opensea.io/collection/0x9d291c7a50a3bf0980e732890177fd4e0998e13a",
            label: { action: "viewNft" },
          },
        ],
      },
      {
        id: "volcano",
        accent: "violet",
        images: [{ source: volcano, alt: "Volcano NFT - on-chain generative SVG" }],
        links: [
          { href: "https://github.com/mokaiko/volcano-nft", label: { text: "GitHub" }, primary: true },
          {
            href: "https://testnet.rarible.com/collection/0x37d272B8d4f844c29eB05C5ABC8271E8f22cFeA3/activity",
            label: { action: "viewNft" },
          },
          { href: "https://youtu.be/g_ULDhqWbtY", label: { action: "viewIntroVideo" } },
        ],
      },
      {
        id: "apollo",
        accent: "violet",
        images: [{ source: apollo, alt: "Apollo Protocol" }],
        links: [
          { href: "https://github.com/0xApolloCrypto", label: { text: "GitHub" }, primary: true },
          {
            href: "https://andromeda-explorer.metis.io/address/0xC09d94b59705863174A09CC38506EADcC76C086b/contracts",
            label: { action: "viewProject" },
          },
        ],
      },
      {
        id: "hashtag",
        accent: "violet",
        images: [{ source: hashtag, alt: "HashTag - block explorer extension" }],
        links: [
          {
            href: "https://social-media-block-explorer.vercel.app/",
            label: { action: "viewWebsite" },
            primary: true,
          },
          {
            href: "https://youtu.be/b9cp6FqVDuc?si=rXhOVy5ENXnVQ6sk",
            label: { action: "viewIntroVideo" },
          },
        ],
      },
      {
        id: "cryptoTrends",
        accent: "violet",
        images: [{ source: cryptoTrends, alt: "CryptoTrends Indicators" }],
        links: [
          {
            href: "https://crypto-trends-indicators.vercel.app/index.html",
            label: { action: "viewWebsite" },
            primary: true,
          },
        ],
      },
    ],
  },
];
```

- [ ] **Step 5：写 `src/content/contacts.ts`**

```ts
import type { Contact } from "./types";

export const contacts: readonly Contact[] = [
  { id: "email", label: "Email", href: "mailto:vipmenghaigang@gmail.com" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/mokaiko/" },
  { id: "github", label: "GitHub", href: "https://github.com/mokaiko/" },
  { id: "discord", label: "Discord", href: "https://discord.com/users/782056032867188736" },
];
```

- [ ] **Step 6：类型检查**

Run：`npx tsc --noEmit`
Expected：无输出。

- [ ] **Step 7：提交**

```bash
git add -A src/assets src/content public
git commit -m "move images to src/assets and extract locale-independent content

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8：组件

**Files：** Create `src/components/` 下的 14 个文件（见下）

类名直接使用 Tailwind 4 的写法：`shadow-sm` → `shadow-xs`、`rounded` → `rounded-sm`、`flex-shrink-0` → `shrink-0`、`bg-opacity-75` → `/75`、`space-x-*` → `gap-*`、`bg-gradient-to-b` → `bg-linear-to-b`、`aspect-[4/3]` → `aspect-4/3`。

- [ ] **Step 1：`src/components/icons.tsx`**（SVG path 与旧代码逐字一致）

```tsx
import type { ComponentType, SVGProps } from "react";

import type { ContactId } from "@/content/types";

type IconProps = SVGProps<SVGSVGElement>;

export function EmailIcon(props: IconProps) {
  return (
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export function DiscordIcon(props: IconProps) {
  return (
    <svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09c-.01-.02-.04-.03-.07-.03c-1.5.26-2.93.71-4.27 1.33c-.01 0-.02.01-.03.02C2.44 8.78 1.71 12.23 2.04 15.64c0 .02.01.04.03.05c1.57 1.15 3.1 1.84 4.59 2.3c.03.01.06 0 .07-.02c.4-.55.76-1.13 1.07-1.74c.02-.04 0-.08-.04-.09c-.57-.22-1.11-.48-1.64-.78c-.04-.02-.04-.08-.01-.11c.11-.08.22-.17.33-.25c.02-.02.05-.02.07-.01c3.44 1.57 7.15 1.57 10.55 0c.02-.01.05-.01.07.01c.11.09.22.17.33.26c.04.03.04.09-.01.11c-.52.31-1.07.56-1.64.78c-.04.01-.05.06-.04.09c.32.61.67 1.19 1.07 1.74c.03.01.06.02.09.01c1.5-.46 3.02-1.15 4.59-2.3c.02-.01.03-.03.03-.05c.36-3.68-.59-7.09-2.29-10.29c-.01-.02-.02-.03-.04-.03zm-10.56 8.08c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.84 2.12-1.89 2.12zm6.58 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.83 2.12-1.89 2.12z" />
    </svg>
  );
}

export function LocationIcon(props: IconProps) {
  return (
    <svg
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"
      />
    </svg>
  );
}

export function ImagePlaceholderIcon(props: IconProps) {
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      viewBox="0 0 24 24"
      aria-hidden="true"
      {...props}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
      />
    </svg>
  );
}

export const contactIcons: Record<ContactId, ComponentType<IconProps>> = {
  email: EmailIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  discord: DiscordIcon,
};
```

- [ ] **Step 2：`src/components/language-switcher.tsx`**

```tsx
"use client";

import Link from "next/link";

import {
  htmlLang,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  localeLabels,
  switcherOrder,
  type Locale,
} from "@/i18n/config";

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

interface LanguageSwitcherProps {
  current: Locale;
  label: string;
}

/** Same look as the old buttons; `replace` + `scroll={false}` keep history and scroll position as before. */
export function LanguageSwitcher({ current, label }: LanguageSwitcherProps) {
  return (
    <nav aria-label={label} className="flex gap-2 rounded-lg bg-blue-700 p-1">
      {switcherOrder.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={`/${locale}`}
            replace
            scroll={false}
            hrefLang={htmlLang[locale]}
            lang={htmlLang[locale]}
            aria-current={active ? "page" : undefined}
            onClick={() => rememberLocale(locale)}
            className={`rounded-md px-3 py-1 text-sm font-medium transition-all duration-200 ${
              active ? "bg-white text-blue-800 shadow-xs" : "text-blue-100 hover:bg-blue-600 hover:text-white"
            }`}
          >
            {localeLabels[locale]}
          </Link>
        );
      })}
    </nav>
  );
}
```

- [ ] **Step 3：`src/components/site-header.tsx`**

```tsx
import type { Locale } from "@/i18n/config";

import { LanguageSwitcher } from "./language-switcher";

interface SiteHeaderProps {
  name: string;
  locale: Locale;
  switcherLabel: string;
}

export function SiteHeader({ name, locale, switcherLabel }: SiteHeaderProps) {
  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-blue-800 text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <h1 className="text-xl font-bold md:text-2xl">{name}</h1>
        <LanguageSwitcher current={locale} label={switcherLabel} />
      </div>
    </header>
  );
}
```

- [ ] **Step 4：`src/components/social-links.tsx`**

```tsx
import { contacts } from "@/content/contacts";
import { externalLinkProps } from "@/lib/external-link";

import { contactIcons } from "./icons";

/** Round icon buttons under the avatar. */
export function SocialLinks() {
  return (
    <div className="flex justify-center gap-4">
      {contacts.map(({ id, label, href }) => {
        const Icon = contactIcons[id];
        return (
          <a
            key={id}
            href={href}
            {...externalLinkProps(href)}
            aria-label={label}
            title={label}
            className="group rounded-full bg-gray-50 p-3 transition-colors hover:bg-gray-100"
          >
            <Icon className="h-6 w-6 text-gray-800 group-hover:text-gray-900" />
          </a>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 5：`src/components/profile-section.tsx`**

旧代码里有一个始终为空的 `<h3 className="mb-4">`。它的外边距会和上方 `div.mb-8` 折叠，对版面没有任何影响，所以直接删除（spec 修订 5）。

```tsx
import Image from "next/image";

import avatar from "@/assets/me.png";
import type { Dictionary } from "@/i18n/types";

import { LocationIcon } from "./icons";
import { SocialLinks } from "./social-links";

export function ProfileSection({ profile }: { profile: Dictionary["profile"] }) {
  return (
    <section className="mb-16">
      <div className="flex justify-center">
        <div className="flex w-full max-w-4xl flex-col items-center justify-center lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          <div className="mb-6 flex shrink-0 flex-col items-center lg:mb-0">
            <Image
              src={avatar}
              alt={profile.name}
              loading="eager"
              sizes="(min-width: 768px) 160px, 128px"
              className="mx-auto mb-6 h-32 w-32 rounded-full border-4 border-white object-cover shadow-lg md:h-40 md:w-40"
            />
            <SocialLinks />
          </div>

          <div className="max-w-2xl flex-1 text-center lg:text-left">
            <div className="mb-8">
              <h2 className="mb-4 text-4xl font-bold">{profile.name}</h2>
              <p className="mb-6 flex items-center justify-center text-lg text-gray-500 lg:justify-start">
                <LocationIcon className="mr-2 h-5 w-5" />
                {profile.location}
              </p>
              <p className="mb-1 text-xl text-gray-600">{profile.position}</p>
              <p className="mb-2 text-xl text-gray-600">{profile.positionSub}</p>
            </div>
            <p className="leading-relaxed text-gray-700">{profile.bio}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 6：`src/components/skill-tag.tsx` 与 `src/components/skills-section.tsx`**

`skill-tag.tsx`：

```tsx
import Image from "next/image";

import type { SkillTag } from "@/content/types";

export function SkillTagBadge({ tag }: { tag: SkillTag }) {
  const { icon } = tag;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3 py-1 text-sm text-indigo-700 shadow-xs">
      {icon.kind === "emoji" ? (
        <span aria-hidden="true">{icon.value}</span>
      ) : (
        <Image
          src={icon.source.src}
          width={icon.source.width}
          height={icon.source.height}
          sizes="16px"
          unoptimized={icon.unoptimized}
          alt=""
          aria-hidden="true"
          className="h-4 w-4 shrink-0 object-contain"
        />
      )}
      {tag.name}
    </span>
  );
}
```

`skills-section.tsx`：

```tsx
import { skillGroups } from "@/content/skills";
import type { Dictionary } from "@/i18n/types";

import { SkillTagBadge } from "./skill-tag";

export function SkillsSection({ skills }: { skills: Dictionary["skills"] }) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">{skills.heading}</h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="rounded-xl border border-indigo-100 bg-linear-to-b from-indigo-50 to-white p-6 shadow-md transition-shadow hover:shadow-lg"
          >
            <h3 className="mb-4 text-lg font-semibold text-indigo-700">{skills.groups[group.id]}</h3>
            <div className="flex flex-wrap gap-2">
              {group.tags.map((tag) => (
                <SkillTagBadge key={tag.name} tag={tag} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 7：`src/components/card-description.tsx`**

```tsx
import { isBulletLine } from "@/lib/description";

/** Renders one <p> per line; bullet lines get a hanging indent so wrapped text aligns. */
export function CardDescription({ lines }: { lines: readonly string[] }) {
  return (
    <div className="flex-1 text-sm leading-relaxed text-gray-600">
      {lines.map((line, index) => (
        <p key={index} className={isBulletLine(line) ? "-indent-4 pl-4" : undefined}>
          {line}
        </p>
      ))}
    </div>
  );
}
```

- [ ] **Step 8：`src/components/zoomable-image.tsx`**

```tsx
"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import type { ShowcaseImage } from "@/content/types";

interface ZoomableImageProps {
  image: ShowcaseImage;
  borderClassName: string;
  closeLabel: string;
}

/**
 * Thumbnail button that opens the full image in a native modal <dialog>.
 * Clicking anywhere in the dialog or pressing Esc closes it, as before.
 * The full image is only rendered while open and is served unoptimized,
 * so it keeps its original resolution and on-screen size.
 */
export function ZoomableImage({ image, borderClassName, closeLabel }: ZoomableImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const { source, alt } = image;

  const show = () => {
    setOpen(true);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        title={alt}
        onClick={show}
        className="flex w-full items-center justify-center rounded-sm p-0 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        <Image
          src={source.src}
          width={source.width}
          height={source.height}
          sizes="128px"
          alt={alt}
          className={`h-auto max-h-44 w-auto max-w-full rounded-sm border object-contain shadow-xs transition-transform duration-200 hover:scale-105 ${borderClassName}`}
        />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClose={() => setOpen(false)}
        onClick={close}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-black/75 p-4 text-gray-800 backdrop:bg-transparent"
      >
        {open && (
          <div className="flex h-full items-center justify-center">
            <div className="relative max-h-full max-w-4xl">
              <Image
                src={source.src}
                width={source.width}
                height={source.height}
                alt={alt}
                unoptimized
                className="h-auto max-h-[80vh] w-full max-w-[90vw] rounded-lg shadow-2xl"
              />
              <button
                type="button"
                onClick={close}
                aria-label={closeLabel}
                className="absolute top-4 right-4 rounded-full bg-white p-2 shadow-lg transition-colors hover:bg-gray-100"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
```

- [ ] **Step 9：`src/components/showcase-card.tsx`**

```tsx
import type { Accent, LinkLabel, ShowcaseItem } from "@/content/types";
import type { Dictionary, ShowcaseText } from "@/i18n/types";
import { externalLinkProps } from "@/lib/external-link";

import { CardDescription } from "./card-description";
import { ImagePlaceholderIcon } from "./icons";
import { ZoomableImage } from "./zoomable-image";

// Tailwind needs complete class names in source, so every accent is spelled out.
const accentStyles: Record<Accent, { card: string; media: string; image: string }> = {
  orange: { card: "border-orange-100", media: "border-orange-100 bg-orange-50/70", image: "border-orange-200" },
  blue: { card: "border-blue-100", media: "border-blue-100 bg-blue-50/70", image: "border-amber-300" },
  rose: { card: "border-rose-100", media: "border-rose-100 bg-rose-50/70", image: "border-rose-200" },
  emerald: { card: "border-emerald-100", media: "border-emerald-100 bg-emerald-50/70", image: "border-emerald-200" },
  violet: { card: "border-violet-100", media: "border-violet-100 bg-violet-50/70", image: "border-violet-200" },
};

const PRIMARY_LINK = "rounded-md bg-blue-500 px-2.5 py-1 text-sm text-white transition-colors hover:bg-blue-600";
const SECONDARY_LINK =
  "rounded-md border border-gray-300 px-2.5 py-1 text-sm text-gray-600 transition-colors hover:bg-gray-50";

export type ShowcaseLabels = Pick<Dictionary, "actions" | "metaLabels" | "ui">;

function linkText(label: LinkLabel, actions: Dictionary["actions"]) {
  return "action" in label ? actions[label.action] : label.text;
}

interface ShowcaseCardProps<Id extends string> {
  item: ShowcaseItem<Id>;
  text: ShowcaseText;
  labels: ShowcaseLabels;
}

/** Image column on the left, text on the right. Shared by certificates and projects. */
export function ShowcaseCard<Id extends string>({ item, text, labels }: ShowcaseCardProps<Id>) {
  const accent = accentStyles[item.accent];
  const links = item.links ?? [];
  const meta = item.meta ?? [];

  return (
    <div
      className={`flex overflow-hidden rounded-xl border bg-white shadow-xs transition-shadow hover:shadow-lg ${accent.card}`}
    >
      <div
        className={`flex w-28 shrink-0 flex-col items-center justify-center gap-3 border-r p-3 sm:w-32 ${accent.media}`}
      >
        {item.images.length === 0 ? (
          <div
            className="flex aspect-4/3 w-full items-center justify-center rounded-sm border border-dashed border-slate-300"
            aria-hidden="true"
          >
            <ImagePlaceholderIcon className="h-6 w-6 text-slate-300" />
          </div>
        ) : (
          item.images.map((image) => (
            <ZoomableImage
              key={image.source.src}
              image={image}
              borderClassName={accent.image}
              closeLabel={labels.ui.close}
            />
          ))
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-4">
        <h4 className="mb-1.5 text-base leading-snug font-semibold text-gray-800">{text.title}</h4>
        <CardDescription lines={text.description} />

        {links.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                {...externalLinkProps(link.href)}
                className={link.primary ? PRIMARY_LINK : SECONDARY_LINK}
              >
                {linkText(link.label, labels.actions)}
              </a>
            ))}
          </div>
        )}

        {meta.length > 0 && (
          <div className="mt-3 space-y-0.5 border-t border-gray-100 pt-2.5 text-xs text-gray-400">
            {meta.map((entry) => (
              <p key={entry.label}>{`${labels.metaLabels[entry.label]}: ${entry.value}`}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 10：`src/components/showcase-section.tsx`**

```tsx
import type { ShowcaseGroup } from "@/content/types";
import type { ShowcaseText } from "@/i18n/types";

import { ShowcaseCard, type ShowcaseLabels } from "./showcase-card";

interface ShowcaseSectionProps<GroupId extends string, Id extends string> {
  heading: string;
  groups: readonly ShowcaseGroup<GroupId, Id>[];
  groupTitles: Readonly<Record<GroupId, string>>;
  texts: Readonly<Record<Id, ShowcaseText>>;
  labels: ShowcaseLabels;
}

/** A section of grouped cards, e.g. certificates (AI / NFT) or projects (edu / life / web3). */
export function ShowcaseSection<GroupId extends string, Id extends string>({
  heading,
  groups,
  groupTitles,
  texts,
  labels,
}: ShowcaseSectionProps<GroupId, Id>) {
  return (
    <section className="mb-16">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">{heading}</h2>
      <div className="flex flex-col gap-10">
        {groups.map((group) => (
          <div key={group.id}>
            <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-gray-700">
              <span className={`inline-block h-4 w-1 rounded-full ${group.barClassName}`} />
              {groupTitles[group.id]}
            </h3>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <ShowcaseCard key={item.id} item={item} text={texts[item.id]} labels={labels} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 11：`src/components/contact-section.tsx`**

```tsx
import { contacts } from "@/content/contacts";
import type { ContactId } from "@/content/types";
import { externalLinkProps } from "@/lib/external-link";

import { contactIcons } from "./icons";

const iconColor: Record<ContactId, string> = {
  email: "text-gray-700",
  linkedin: "text-blue-600",
  github: "text-gray-800",
  discord: "text-indigo-500",
};

export function ContactSection({ heading }: { heading: string }) {
  return (
    <section className="mx-auto max-w-2xl">
      <h3 className="mb-6 text-center text-2xl font-semibold">{heading}</h3>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {contacts.map(({ id, label, href }) => {
          const Icon = contactIcons[id];
          return (
            <a
              key={id}
              href={href}
              {...externalLinkProps(href)}
              className="flex items-center rounded-lg bg-gray-50 p-4 hover:bg-gray-100"
            >
              <Icon className={`mr-3 h-6 w-6 ${iconColor[id]}`} />
              <span>{label}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
```

- [ ] **Step 12：`src/components/copyright-year.tsx` 与 `src/components/site-footer.tsx`**

`copyright-year.tsx`：

```tsx
"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

/**
 * Pages are prerendered at build time; this shows the visitor's current year after hydration
 * (like the old client-rendered footer) without a hydration mismatch.
 */
export function CopyrightYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => buildYear);
}
```

`site-footer.tsx`：

```tsx
import { CopyrightYear } from "./copyright-year";

const BUILD_YEAR = new Date().getFullYear();

export function SiteFooter({ name }: { name: string }) {
  return (
    <footer className="container mx-auto px-4 py-6 text-center text-sm text-gray-500">
      <p>
        © <CopyrightYear buildYear={BUILD_YEAR} /> {name}. All rights reserved.
      </p>
    </footer>
  );
}
```

- [ ] **Step 13：lint**

Run：`npx eslint src`
Expected：没有输出。

这一步不跑 `tsc`：开启 `typedRoutes` 后，`<Link href="/ja">` 要等 `app/[lang]` 存在、`next typegen` 重新生成路由类型后才能通过检查。完整的类型检查放在 Task 9 Step 6。

- [ ] **Step 14：提交**

```bash
git add src/components
git commit -m "split the page into typed components

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9：App Router 入口，删除旧代码

**Files：**
- Create：`src/app/globals.css`、`src/app/[lang]/layout.tsx`、`src/app/[lang]/page.tsx`、`src/i18n/get-dictionary.ts`
- Delete：`pages/`、`styles/`

- [ ] **Step 1：`src/app/globals.css`**

```css
@import "tailwindcss";

@layer base {
  /* Tailwind 4 defaults buttons to cursor: default; keep v3's pointer. */
  button:not(:disabled),
  [role="button"]:not(:disabled) {
    cursor: pointer;
  }
}

body {
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans",
    "Helvetica Neue", sans-serif;
}
```

- [ ] **Step 2：`src/i18n/get-dictionary.ts`**

```ts
import "server-only";

import type { Locale } from "./config";
import type { Dictionary } from "./types";

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  ja: () => import("./dictionaries/ja").then((module) => module.ja),
  en: () => import("./dictionaries/en").then((module) => module.en),
  zh: () => import("./dictionaries/zh").then((module) => module.zh),
};

export function getDictionary(locale: Locale): Promise<Dictionary> {
  return loaders[locale]();
}
```

- [ ] **Step 3：`src/app/[lang]/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { htmlLang, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: dict.meta.title,
    description: SITE_DESCRIPTION,
    robots: { index: false, follow: false },
    icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((locale) => [htmlLang[locale], `/${locale}`])),
        "x-default": "/",
      },
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={htmlLang[lang]}>
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 4：`src/app/[lang]/page.tsx`**

```tsx
import { notFound } from "next/navigation";

import { ContactSection } from "@/components/contact-section";
import { ProfileSection } from "@/components/profile-section";
import { ShowcaseSection } from "@/components/showcase-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";
import { certificateGroups } from "@/content/certificates";
import { projectGroups } from "@/content/projects";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <SiteHeader name={dict.profile.name} locale={lang} switcherLabel={dict.ui.languageSwitcher} />

      <main className="container mx-auto px-4 pt-24 pb-10">
        <ProfileSection profile={dict.profile} />
        <SkillsSection skills={dict.skills} />
        <ShowcaseSection
          heading={dict.certificates.heading}
          groups={certificateGroups}
          groupTitles={dict.certificates.groups}
          texts={dict.certificates.items}
          labels={dict}
        />
        <ShowcaseSection
          heading={dict.projects.heading}
          groups={projectGroups}
          groupTitles={dict.projects.groups}
          texts={dict.projects.items}
          labels={dict}
        />
        <ContactSection heading={dict.contact.heading} />
      </main>

      <SiteFooter name={dict.profile.name} />
    </div>
  );
}
```

- [ ] **Step 5：删除旧代码**

```bash
git rm -rq pages styles
```

- [ ] **Step 6：类型检查**

Run：`npm run typecheck`
Expected：无错误。

**如果报 `Cannot find module or type declarations for side-effect import of '../globals.css'`**（TS 6 默认开启 `noUncheckedSideEffectImports`，而 Next 的类型没有声明 `*.css`）：新建 `src/types/css.d.ts`，内容是 `declare module "*.css";`，然后重跑。

**如果 `alternates.languages` 报类型错误：** 改成显式对象 `{ ja: "/ja", en: "/en", "zh-CN": "/zh", "x-default": "/" }`，然后重跑。

- [ ] **Step 7：lint 与测试**

Run：`npm run lint && npm test`
Expected：lint 无错误；测试全部通过。

- [ ] **Step 8：构建**

Run：`npm run build 2>&1 | tee /private/tmp/claude-501/-Users-mokaiko--claude-spares-spare-6dLSI3/184cf938-24b4-491c-91d7-052336fa4ef1/scratchpad/build.log`

Expected：
- 日志中有类型检查步骤（`Running TypeScript` 或 `Linting and checking validity of types` 之类的提示），而不是被跳过
- 路由表中 `/[lang]` 标为 `●`（SSG），下面列出 `/ja` `/en` `/zh`
- 出现 `Proxy` 一行
- 没有 warning 提到 `images`、`remotePatterns` 或 `qualities`

- [ ] **Step 9：提交**

```bash
git add -A
git commit -m "render the site from the App Router and remove the pages router

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10：README 与格式化

**Files：**
- Modify：`README.md`；所有源文件（Prettier 格式化）

- [ ] **Step 1：重写 `README.md`**

````markdown
# 私の個人ホームページ

https://mokaiko.vercel.app/

プロフィール・AI スキル・証明書・プロジェクトを掲載している個人ホームページです。

## 機能

- 多言語対応（日本語・簡体字中国語・英語）：`/ja` `/en` `/zh`
  - `/` にアクセスすると、Cookie（前回選んだ言語）→ ブラウザの言語 → 日本語 の順で振り分けます
- モバイルフレンドリーなレスポンシブデザイン
- 証明書・プロジェクト画像の拡大表示

## 技術スタック

- Next.js 16（App Router・静的生成）/ React 19
- TypeScript 6（strict）
- Tailwind CSS 4
- ESLint / Prettier / Vitest
- Vercel デプロイ

## ディレクトリ構成

```
src/
  app/[lang]/        ページとレイアウト（言語ごとに静的生成）
  proxy.ts           言語プレフィックスのないパスをリダイレクト
  i18n/              言語設定・言語判定・辞書（dictionaries/ja.ts など）
  content/           言語に依存しないデータ（リンク・画像・配色）
  components/        UI コンポーネント
  lib/               小さなユーティリティ
  assets/            画像
```

## 開発

Node.js 22.13 以上が必要です。

```bash
npm install          # 依存パッケージのインストール
npm run dev          # 開発サーバー
npm run build        # 本番ビルド
npm start            # 本番モード
npm run lint         # ESLint
npm run typecheck    # 型チェック
npm test             # テスト
npm run format       # Prettier で整形
```

## コンテンツの追加

### プロジェクトを追加する

1. `src/content/types.ts` の `ProjectId` に ID を追加
2. 画像を `src/assets/` に置き、`src/content/projects.ts` の該当グループに項目を追加
3. `src/i18n/dictionaries/{ja,en,zh}.ts` の `projects.items` にタイトルと説明を追加（漏れがあると型エラーになります）

### 言語を追加する

1. `src/i18n/config.ts` の `locales`・`htmlLang`・`localeLabels`・`switcherOrder` に追加
2. `src/proxy.ts` の `matcher` に言語コードを追加（テストで同期をチェックしています）
3. `src/i18n/dictionaries/` に辞書ファイルを追加し、`src/i18n/get-dictionary.ts` に登録
````

- [ ] **Step 2：格式化并检查**

```bash
npm run format
npm run format:check && npm run lint && npm run typecheck && npm test
```

Expected：全部通过。

- [ ] **Step 3：提交**

```bash
git add -A
git commit -m "update README and format sources

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 11：验证功能不变

不改代码。发现问题时用 superpowers:systematic-debugging 排查，修好后单独提交。

- [ ] **Step 1：启动新旧两个版本（都放到后台运行）**

```bash
# 新版（worktree）：生产模式
cd /Users/mokaiko/my-apps-workspace/my-personal-website/.worktrees/refactor-typescript && npm run build && npx next start -p 3000
```

```bash
# 旧版（main checkout，已有 Next 12 的 node_modules）
cd /Users/mokaiko/my-apps-workspace/my-personal-website && npx next dev -p 3001
```

**如果旧版在 Node 24 上起不来：** 改用线上 https://mokaiko.vercel.app/ 作为对照，并在汇报里注明。

- [ ] **Step 2：用 curl 验证重定向和状态码**

```bash
curl -sI http://localhost:3000/ | grep -iE "^(HTTP|location)"
curl -sI -H "Accept-Language: en-US,en;q=0.9" http://localhost:3000/ | grep -iE "^(HTTP|location)"
curl -sI -H "Accept-Language: zh-TW" http://localhost:3000/ | grep -iE "^(HTTP|location)"
curl -sI -H "Accept-Language: en-US" -H "Cookie: NEXT_LOCALE=zh" http://localhost:3000/ | grep -iE "^(HTTP|location)"
for p in ja en zh; do curl -s -o /dev/null -w "/$p %{http_code}\n" http://localhost:3000/$p; done
curl -s -o /dev/null -w "/ja/foo %{http_code}\n" http://localhost:3000/ja/foo
curl -s -o /dev/null -w "/fr %{http_code}\n" -L http://localhost:3000/fr
curl -s http://localhost:3000/zh | grep -o '<html lang="[^"]*"'
curl -s http://localhost:3000/en | grep -oE '<title>[^<]*</title>|hreflang="[^"]*"|name="robots" content="[^"]*"'
```

Expected：
- `/` → 307，location 依次为 `/ja`、`/en`、`/zh`、`/zh`
- `/ja` `/en` `/zh` → 200；`/ja/foo` → 404；`/fr`（跟随重定向）→ 404
- `/zh` 的 `<html lang="zh-CN">`
- `/en` 的标题是 `Mo Kaiko's Personal Website`（HTML 中的撇号会被转义），有 `hreflang` 的 `ja` `en` `zh-CN` `x-default`，robots 是 `noindex, nofollow`

**如果 `/ja/foo` 不是 404，或者渲染报错：** 新建 `src/app/[lang]/[...rest]/page.tsx`：

```tsx
import { notFound } from "next/navigation";

export default function CatchAll() {
  notFound();
}
```

重新构建后再验证，并单独提交（`render unknown localized paths as 404`）。

- [ ] **Step 3：逐屏对比截图**

使用内置浏览器面板，对照 `http://localhost:3001/`（旧版：用顶栏按钮切换语言）和 `http://localhost:3000/{ja,en,zh}`（新版）。用 `resize_window` 依次设置宽度 375×812、768×1024、1280×800，每种语言每个宽度都截图，从上到下逐段比对：顶栏、头像与简介、技能卡、证书卡、项目卡、联系方式、页脚。测完后用 `preset: "desktop"` 恢复窗口尺寸。

Expected：布局、文字、换行、颜色、间距一致。允许的差异只有 spec 第 12 节列出的几项（OKLCH 颜色的细微差别、手机上 hover 不再停留等）。

- [ ] **Step 4：交互检查（新版）**

1. 滚动到项目区，点「EN」：URL 变成 `/en`，**滚动位置不变**，浏览器后退不会回到上一种语言；`document.cookie` 里有 `NEXT_LOCALE=en`。
2. 打开 `http://localhost:3000/`，确认被重定向到 `/en`（cookie 生效）。
3. 逐个点击卡片图片（包括 Alchemy 卡片的两张、Encode 和以太坊十周年的远程图、火山 SVG）：弹窗打开，大图尺寸与旧版一致；分别用点遮罩、点图片、点 ✕、按 Esc 关闭。
4. 所有外链的 `href` 与旧版一致：分别在新旧两个页面上执行 `[...document.querySelectorAll('a')].map(a => a.href + ' ' + (a.target||'')).join('\n')`，比较两份输出（新版多出的只应该是语言切换的 3 个链接）。
5. 控制台没有 error，也没有 hydration 警告。

- [ ] **Step 5：停掉服务，汇报结果**

停掉两个后台服务。汇报内容：每项检查的结果、发现并修复的问题（含提交）、无法验证的项目。

---

### Task 12：收尾

- [ ] **Step 1：** 使用 superpowers:finishing-a-development-branch，让用户选择合并到 main、开 PR，还是保留分支。不要自行合并或推送。
