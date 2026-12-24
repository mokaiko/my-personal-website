import {
  getRedirectUrl,
  getRewrittenUrl,
  unstable_doesMiddlewareMatch,
} from "next/experimental/testing/server";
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
    const response = proxy(
      request("/", { "accept-language": "en-US,en;q=0.9" }),
    );
    expect(response.status).toBe(307);
    expect(getRedirectUrl(response)).toBe(`${BASE}/en`);
  });

  it("prefers the locale cookie", () => {
    const response = proxy(
      request("/", { "accept-language": "en-US", cookie: "NEXT_LOCALE=zh" }),
    );
    expect(getRedirectUrl(response)).toBe(`${BASE}/zh`);
  });

  // 搜索引擎爬虫不带 Accept-Language，要在根地址直接拿到日语页面，而不是跳转
  it.each([
    ["without any hints", {}],
    ["for a Japanese browser", { "accept-language": "ja,en;q=0.8" }],
    [
      "for the ja cookie",
      { "accept-language": "en-US", cookie: "NEXT_LOCALE=ja" },
    ],
  ])("serves the Japanese page at / %s", (_, headers) => {
    const response = proxy(request("/", headers));
    expect(getRedirectUrl(response)).toBeNull();
    expect(getRewrittenUrl(response)).toBe(`${BASE}/ja`);
  });

  it("still redirects other paths to ja", () => {
    expect(getRedirectUrl(proxy(request("/foo")))).toBe(`${BASE}/ja/foo`);
  });

  it("keeps the rest of the path and the query string", () => {
    const response = proxy(request("/foo?x=1", { "accept-language": "en" }));
    expect(getRedirectUrl(response)).toBe(`${BASE}/en/foo?x=1`);
  });

  it("redirects HEAD requests like GET", () => {
    const response = proxy(
      new NextRequest(new URL("/", BASE), {
        method: "HEAD",
        headers: { "accept-language": "en" },
      }),
    );
    expect(getRedirectUrl(response)).toBe(`${BASE}/en`);
  });

  // Vercel Web Analytics posts page views to /<random-path>/view, which the matcher
  // cannot exclude in advance; only navigations should be redirected.
  it.each(["POST", "PUT", "OPTIONS"])("lets %s requests through", (method) => {
    const response = proxy(
      new NextRequest(new URL("/a1b2c3/view", BASE), { method }),
    );
    expect(getRedirectUrl(response)).toBeNull();
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });
});

describe("proxy matcher", () => {
  const matches = (url: string) =>
    unstable_doesMiddlewareMatch({ config, url });

  it.each(["/", "/foo", "/japan", "/english/page"])("runs for %s", (url) => {
    expect(matches(url)).toBe(true);
  });

  it.each([
    "/_next/static/chunk.js",
    "/_next/image",
    "/favicon.svg",
    "/api/hello",
  ])("skips %s", (url) => {
    expect(matches(url)).toBe(false);
  });

  // 保证 matcher 正则里写死的语言列表和 config.ts 一致
  it.each(
    locales.flatMap((locale) => [
      `/${locale}`,
      `/${locale}/`,
      `/${locale}/anything`,
    ]),
  )("skips locale path %s", (url) => {
    expect(matches(url)).toBe(false);
  });
});
