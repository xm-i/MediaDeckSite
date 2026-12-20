# AGENTS.md

このリポジトリは、Windows 向けメディア管理アプリケーション **MediaDeck**（[xm-i/MediaDeck](https://github.com/xm-i/MediaDeck)）の公式 Web サイトおよびドキュメントサイト（`MediaDeckSite`）です。

## 技術スタック・開発環境

- **フロントエンド (`frontend/`)**:
  - **フレームワーク**: Vue 3 (`<script setup lang="ts">`) + Vue Router 5
  - **ビルドツール / 言語**: Vite 8 + TypeScript (`~6.0`) + `vue-tsc`
  - **ランタイム要件**: Node.js `^20.19.0 || >=22.12.0`（CI では Node 24 を使用）
  - **スタイリング**: 素の CSS + CSS カスタムプロパティ（`frontend/src/index.css`）。CSS フレームワークは未導入
  - **アイコン**: 現状はインライン SVG を使用（`frontend/package.json` には `lucide-vue-next` が含まれている）
  - **TypeScript 設定**: `frontend/tsconfig.app.json` で `"noUncheckedIndexedAccess": true` およびパスエイリアス `@/*`（`./src/*`）が有効
  - **Lint / フォーマット**: ESLint（`eslint.config.ts`、`eslint-plugin-vue` + `typescript-eslint`）と Prettier（`.prettierrc.json`）。テストランナーは未導入
- **バックエンド (`backend/`)**:
  - **フレームワーク / ランタイム**: ASP.NET Core (`.NET 10` / `net10.0`)
  - **役割**: API エンドポイント（`/api/*`）および本番ビルド済みフロントエンド（`wwwroot/`）の SPA 配信

## 主要コマンド

### フロントエンド (`frontend/`)

```sh
# 依存パッケージのインストール（CI では npm ci）
cd frontend && npm install

# 開発サーバー起動 (vite、/api は http://localhost:5000 へプロキシ)
npm run dev

# Vue + TypeScript の型チェック (vue-tsc --build)
npm run type-check

# ESLint（自動修正あり / CI と同じチェックのみ）
npm run lint
npm run lint:check

# Prettier（整形 / CI と同じチェックのみ）
npm run format
npm run format:check

# 型チェックと本番ビルドを並列実行し frontend/dist/ へ出力
npm run build

# 型チェックなしでビルドのみ実行 (vite build)
npm run build-only

# ビルド済み frontend/dist/ のローカルプレビュー (vite preview)
npm run preview
```

### バックエンド (`backend/` / ルート)

```sh
# ソリューション全体のビルド
dotnet build MediaDeckSite.sln

# バックエンド開発サーバー起動 (http://localhost:5000)
dotnet run --project backend/MediaDeckSite.csproj

# 本番発行（frontend/dist が存在する場合は wwwroot/ に同梱して publish/ へ出力）
dotnet publish backend/MediaDeckSite.csproj -c Release -o publish
```

コードを変更した後は、完了前にフロントエンド変更時は `frontend/` で **`npm run lint:check`・`npm run format:check`・`npm run build`**、バックエンド変更時は **`dotnet build MediaDeckSite.sln`** を実行してエラーがないことを確認してください。

## リポジトリ構成

- `MediaDeckSite.sln` — .NET ソリューションファイル
- `frontend/` — Vue 3 + Vite フロントエンド
  - `frontend/index.html` — エントリー HTML（`lang="ja"`、`color-scheme: light dark`、Windows 以外向けに Google Fonts `Noto Sans JP` を読み込み）
  - `frontend/vite.config.ts` — Vite 設定（`/api` を `http://localhost:5000` へプロキシ、vite-ssg の `ssgOptions`、`sitemap.xml` の書き出し）
  - `frontend/src/main.ts` — `ViteSSG` によるアプリ初期化。`npm run build` で全ルートを `dist/<パス>/index.html` に静的 HTML として書き出し、ブラウザではハイドレートする
  - `frontend/src/seo.ts` — ページごとの `<title>`・description・canonical・OGP の定義（`App.vue` の `useHead` で反映）。新しいページを作ったらここにも追加する
  - `frontend/src/docs/pages.ts` — ドキュメントのページ一覧（スラッグ・コンポーネント・タイトル・説明）。ルーター・目次・メタ情報はここから作る
  - `frontend/src/links.ts` — 外部リンク（GitHub・Microsoft Store・ポータブル版 zip など）。URL は直書きせずここから使う
  - `frontend/src/data/releases.json` / `releases.ts` — GitHub Releases の公開済みリリース（版・公開日・本文 HTML）。`npm run build` の前に `scripts/fetch-releases.mjs` が更新する（取得に失敗したら既存のファイルを使う。CI では `GITHUB_TOKEN` を渡す）
  - `frontend/src/App.vue` — 共通レイアウト（固定ナビゲーションバー、768px 未満のモバイルメニュー、フッター、`<router-view />`）
  - `frontend/src/index.css` — デザイントークン（Fluent 準拠。OS のライト／ダークに `light-dark()` で追従、Windows 既定アクセント `#005fb8` / `#60cdff`、角丸 4/8px、4px グリッドの余白、文字サイズ）とボタン等の共通クラス。色は各コンポーネントに直接書かずトークンを使う
  - `frontend/src/router/index.ts` — ルート定義（`routes` と `scrollBehavior` を export。`/docs/*` は `docs/pages.ts` から生成）
  - `frontend/src/views/HomeView.vue` — ランディングページ（ヒーロー＋アプリ画面、画面写真と左右交互に並べた主な機能 6 つ、そのほかの機能、外観、対応ファイル、動作環境、サンプル写真のクレジット）。文言は `messages`（ja / en）にまとめている
  - `frontend/src/views/DocsView.vue` — ドキュメント共通レイアウト（サイドバー、768px 未満のモバイルドロワー、`.docs-content` 向けグローバルスタイル）
  - `frontend/src/views/docs/*.vue` — ドキュメント各ページ（13 ページ。目次は `docs/pages.ts` の `group` で「使い始める／整理する／探す／見る／ツールと設定」に分かれる）
  - `frontend/src/images/` — ロゴなどサイト用の画像アセット（ES import で参照）
  - `frontend/src/assets/screenshots/` — アプリの画面写真（PNG）。撮り方と必要な画像の一覧は同じフォルダの `README.md`。`components/AppScreenshot.vue`（ドキュメントでは番号マーカー付きの `components/DocFigure.vue`）の `name` で参照し、ビルド時に幅違いの WebP（srcset）へ変換される。`<name>.en.png`（英語 UI）・`<name>.dark.png`（ダーク）があれば言語・テーマに合わせて切り替える（`src/screenshots.ts`）。未配置の画像は開発中だけ撮影内容のメモ枠を表示し、本番では表示しない
  - `frontend/public/` — そのまま配信するファイル（`favicon.ico`、共有用画像 `og.png`、`robots.txt`）
- `backend/` — ASP.NET Core (`net10.0`) バックエンド
  - `backend/MediaDeckSite.csproj` — プロジェクト定義（`publish` 時に `frontend/dist` を `wwwroot/` へコピー）
  - `backend/Program.cs` — ASP.NET Core エントリーポイント（ForwardedHeaders、静的ファイル・SPA フォールバック、`/api/health` 等）
  - `backend/Properties/launchSettings.json` — ローカル開発起動設定（`http://localhost:5000`）
  - `backend/appsettings.json` / `backend/appsettings.Development.json` — アプリケーション設定
- `infra/` — Ubuntu 本番環境用のインフラ設定ファイル（systemd サービス定義・Nginx 設定・sudoers 設定・構築手順書）
- `mediadeck_docs_info.md` — MediaDeck 本体の機能・UI・画面構成・ドキュメント構成のまとめ（コンテンツ執筆時の一次参照資料）
- `.agents/skills/anti-slop-design/SKILL.md` — UI/UX 設計・スタイリング・デザインレビュー用のワークスペーススキル（`anti-slop-design`）
- `.github/workflows/ci.yml` — PR と develop / main への push で ESLint・Prettier・型チェック・ビルド・`dotnet build` を実行
- `.github/workflows/deploy.yml` — GitHub Actions による本番ビルド・デプロイ定義

## 開発・編集上のルール

1. **日本語での記述**
   - サイト上の UI テキスト・ドキュメント本文は日本語で記述する（`prop.Width` やツール名・技術固有名詞などの識別子は原語のまま）。
2. **デザインの方向性**
   - サイトはアプリ本体（WinUI 3 / Fluent）と同じ見た目の言葉で作る（Issue #11）。OS のライト／ダーク両方で確認し、アイコン入りカードの並び・方眼背景・見出し上の小ラベル・偽のミニ UI は使わず、アプリの実画面と罫線・余白で構成する。
3. **UI・デザイン編集時のスキル適用**
   - UI の新規構築・CSS 調整・レスポンシブ改善・デザインレビューを行う場合は、ワークスペーススキル `.agents/skills/anti-slop-design/SKILL.md`（`anti-slop-design`）を読み込み、記載された設計原則・アクセシビリティ基準・品質ゲートに沿って作業する。
4. **ドキュメントページの追加・更新**
   - `frontend/src/views/docs/*.vue` は `<template>` 中心のシンプルな HTML（`h1`, `h2`, `h3`, `p`, `ul`, `ol`, `table`, `code`, `kbd`、補足は `<div class="note">`）で記述し、スタイルは `frontend/src/views/DocsView.vue` の `.docs-content` ルールに合わせる。
   - ページを追加・削除・パス変更する場合は **`frontend/src/docs/pages.ts`** だけを更新する（ルーター・目次・メタ情報・sitemap はここから作られる）。公開済みのパスを変えるときは `router/index.ts` に旧パスからのリダイレクトを足す。
   - 画面写真は `DocFigure`（`name`・`alt`・`todo`・`markers`・`items`）で入れる。番号は画像に焼き込まず `markers` の % 位置で重ね、本文や `items` で説明する。新しい画像を足したら `assets/screenshots/README.md` の一覧にも追加する。
   - 画面の項目名はアプリの表示（`MediaDeck/Strings/{ja,en}/Resources.resw`）と同じ言葉で書き、英語版は英語 UI の表記に合わせる。
   - MediaDeck 本体の仕様・機能に関する記述は `mediadeck_docs_info.md` と整合性を取り、確認できない機能や仕様を推測で追加しない。
5. **配列・インデックスアクセス**
   - `noUncheckedIndexedAccess` が有効なため、配列や Record へのインデックスアクセス時は `undefined` の可能性を考慮して型安全に扱う。
6. **プリレンダリング（SSR 相当）での注意**
   - コンポーネントの `setup` 直下やテンプレートで `window`・`document`・`localStorage` を触らない（ビルド時の Node 上で実行される）。ブラウザ専用の処理は `onMounted` 内に書く。
   - 表示言語はビルド時は日本語で描画し、ハイドレート後に `applyPreferredLocale()` で利用者の言語へ切り替える。
   - `document.title` を直接書き換えず、`seo.ts` にページのメタ情報を追加する。
7. **アクセシビリティ**
   - 各ページの本文は `<main id="main">` で囲み、ページ内の `h1` は 1 つにする（スキップリンクとページ遷移時のフォーカス移動がこれを使う）。
   - 画像には内容を表す `alt` を付け、隣に同じ文字がある装飾画像は `alt=""` にする。アイコンだけのボタンには `aria-label` を付ける。
   - 変更後は axe-core（WCAG 2.1 AA）でライト／ダーク両方の違反が 0 件であることを確認する。
8. **生成物の扱い**
   - `frontend/dist/`、`*.tsbuildinfo`、`bin/`、`obj/`、`publish/` などのビルド生成物・キャッシュは `.gitignore` 対象のためコミットしない。

## Git・デプロイ運用

- **デフォルトブランチ**: `develop`（PR は develop 向け）
- **自動デプロイの注意点**: `.github/workflows/deploy.yml` により、**任意の Git タグのプッシュ（`tags: "*"`）または `workflow_dispatch` がトリガーとなって本番サーバー（`/opt/mediadeck.xm-i.net/`）へ `publish/`（ASP.NET Core 発行成果物＋`wwwroot/`）が `rsync -avz --delete` でデプロイ**されます。
  - タグ形式の例: `v1.0.0`, `v1.0.1`, `v1.0.2`, `v1.0.3`
  - CI では `frontend/` で `VITE_APP_ENV=production` を指定して `npm ci` → `npm run build` を実行した後、`dotnet publish backend/MediaDeckSite.csproj -c Release -o publish` を実行します。
- **禁止事項**: ユーザーからの明示的な指示がない限り、Git タグの作成・プッシュや `git push` を実行しないでください。
