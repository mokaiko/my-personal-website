# 私の個人ホームページ

https://mokaiko.vercel.app/

プロフィール・AI スキル・証明書・プロジェクトを掲載している個人ホームページです。

## 機能

- 多言語対応（日本語・簡体字中国語・英語）：`/ja` `/en` `/zh`
  - `/` にアクセスすると、Cookie（前回選んだ言語）→ ブラウザの言語 → 日本語 の順で振り分けます
- モバイルフレンドリーなレスポンシブデザイン
- 証明書・プロジェクト画像の拡大表示
- 検索エンジン・AI 向けの情報（すべて辞書とコンテンツから自動生成）
  - `robots.txt`（全クローラー許可）・`sitemap.xml`（hreflang 付き）
  - 各ページの JSON-LD（schema.org の `ProfilePage` / `Person` / プロジェクト）
  - `/llms.txt`（[llmstxt.org](https://llmstxt.org) 形式の英語サマリー）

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

Node.js 22.13 以上が必要です（開発時は 24 も可）。本番（Vercel）は `package.json` の `engines` で 22.x に固定しています。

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

1. `src/content/types.ts` の `ProjectId` と、画像ごとの `ImageId` に ID を追加
2. 画像を `src/assets/` に置き、`src/content/projects.ts` の該当グループに項目を追加
3. `src/i18n/dictionaries/{ja,en,zh}.ts` の `projects.items` にタイトルと説明、`imageAlts` に画像の代替テキストを追加（漏れがあると型エラーになります）

日付は `{ label: "issuedAt", date: "2026-08-26" }` のように ISO 形式で書くと、各言語の表記（2026年8月26日 / August 26, 2026）で表示されます。

### 言語を追加する

1. `src/i18n/config.ts` の `locales`・`htmlLang`・`localeLabels`・`switcherOrder` に追加
2. `src/proxy.ts` の `matcher` に言語コードを追加（テストで同期をチェックしています）
3. `src/i18n/dictionaries/` に辞書ファイルを追加し、`src/i18n/get-dictionary.ts` に登録
