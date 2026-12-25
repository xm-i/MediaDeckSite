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

# 多言語コンテンツの整合性検証（CI と同じチェック）
npm run check:i18n

# データベースのページ（ER 図）と MediaDeck 本体の DB バージョン・テーブルの一致を検証（CI と同じチェック。
# 本体のソースを GitHub から取得する。MEDIADECK_REPO_DIR に本体のパスを渡すとローカルを読む）
npm run check:db-schema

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

コードを変更した後は、完了前にフロントエンド変更時は `frontend/` で **`npm run lint:check`・`npm run format:check`・`npm run check:i18n`・`npm run check:db-schema`・`npm run build`**、バックエンド変更時は **`dotnet build MediaDeckSite.sln`** を実行してエラーがないことを確認してください。

## リポジトリ構成

- `MediaDeckSite.sln` — .NET ソリューションファイル
- `frontend/` — Vue 3 + Vite フロントエンド
  - `frontend/index.html` — エントリー HTML（`lang="ja"`、`color-scheme: light dark`、Windows 以外向けに Google Fonts `Noto Sans JP` を読み込み）
  - `frontend/vite.config.ts` — Vite 設定（`plugins/vite-plugin-docs-markdown.ts`、`/api` を `http://localhost:5000` へプロキシ、vite-ssg の `ssgOptions`、hreflang 付き `sitemap.xml` の書き出し、配布する JS に含まれるライブラリのライセンス文の `licenses.txt` への書き出し）
  - `frontend/plugins/vite-plugin-docs-markdown.ts` — `src/content/(docs|pages)/<locale>/*.md` を Vue SFC へ変換し（`::: figure` / `::: note` 展開、内部リンクの言語プレフィックス自動付与、`{{` エスケープ）、frontmatter を `virtual:content-meta/<locale>` として公開する Vite プラグイン
  - `frontend/scripts/check-i18n.mjs` — 多言語辞書・Markdown・図版座標・内部リンク・見出し数・技術トークンの整合性を検証するスクリプト（`npm run check:i18n`）
  - `frontend/scripts/check-db-schema.mjs` — ER 図（`src/docs/db-schema/`）が MediaDeck 本体の `DatabaseMigrationRegistry.LatestVersion` と `MediaDeckDbContext` の `DbSet` に追いついているかを検証するスクリプト（`npm run check:db-schema`、CI で実行）
  - `frontend/plugins/vite-plugin-er-diagram.ts` — `*.mmd?er-diagram` の Mermaid `erDiagram` をビルド時に `beautiful-mermaid` で SVG 化する Vite プラグイン（外部フォントを外し、ライト／ダークは SVG 内の `prefers-color-scheme` で切り替える。実行時に Mermaid は読み込まない）
  - `frontend/src/main.ts` — `ViteSSG` によるアプリ初期化。`router.beforeEach` で遷移先ロケールの辞書を動的 `import()` し、ビルド時に全言語ルートを `dist/<lang>/<パス>/index.html` に静的 HTML として書き出す
  - `frontend/src/i18n/locales.ts` — ロケール定義（将来 11 言語拡張用の `ALL_LOCALE_CONFIGS`、公開中の `LOCALES`、URL スラッグ・BCP-47・`og:locale`・自称名・DOM 非依存の URL 変換ヘルパー）
  - `frontend/src/i18n/index.ts` — 現在のルート（URL プレフィックス）を唯一の正とする `useLocale()`、動的辞書ローダー `ensureLocaleLoaded()`、入口ページ用の `resolvePreferredLocale()`
  - `frontend/src/i18n/types.ts` — 全ページの型付き UI 辞書定義 `SiteMessages`
  - `frontend/src/i18n/locales/<locale>/` — ページ単位に分割した型付き UI 辞書（`common.ts`, `home.ts`, `download.ts`, `faq.ts`, `feedback.ts`, `changelog.ts`, `seo.ts`, `index.ts`）
  - `frontend/src/seo.ts` — ロード済み辞書とルート情報から `<title>`・description・canonical・hreflang・`x-default`・OGP（`og:locale` / `og:locale:alternate`）を計算する純粋関数
  - `frontend/src/docs/pages.ts` — ドキュメントのページ構造定義（`slug`・`group`）と動的 Markdown ローダー。タイトル・説明は各 `.md` の frontmatter から取得する
  - `frontend/src/docs/figures.ts` — ドキュメント全 24 図版の共通メタデータ（`aspect`・`todo`・番号マーカー座標 `markers`）。全言語で共用する
  - `frontend/src/docs/diagrams.ts` — ドキュメントの図（Mermaid から作る SVG）の登録。全言語で共用する（`components/DocDiagram.vue` が表示）
  - `frontend/src/docs/db-schema/` — データベースの ER 図（`schema.mmd`）と、図とページが対応する DB バージョン（`version.ts`）
  - `frontend/src/content/docs/<locale>/*.md` — ドキュメント本文 Markdown（14 ページ）
  - `frontend/src/content/pages/<locale>/privacy.md` — プライバシーポリシー本文 Markdown
  - `frontend/src/content/pages.ts` — プライバシーポリシーの動的 Markdown ローダー
  - `frontend/src/data/homeStructure.ts` — トップページの言語非依存な構造データ（画像名・縦横比・撮影メモ・入力例・リンク先）
  - `frontend/src/links.ts` — 外部リンク（GitHub・Microsoft Store・ポータブル版 zip など）。URL は直書きせずここから使う
  - `frontend/src/data/releases.json` / `releases.ts` — GitHub Releases の公開済みリリース（版・公開日など）。`npm run build` の前に `scripts/fetch-releases.mjs` が更新する（取得に失敗したら既存のファイルを使う。CI では `GITHUB_TOKEN` を渡す）
  - `frontend/src/data/changelog/<locale>.json` / `changelog.ts` — 言語ごとの各版の更新内容（HTML と実際の言語）。同じスクリプトが、英・日は GitHub Releases の本文、ほかの言語は本体の `docs/changelog/CHANGELOG.<locale>.md`（既定ブランチ）から作る。更新履歴ページへ移る前に表示中の言語の分だけを読み込む。手元の本体から作るときは `MEDIADECK_REPO_DIR` に本体のパスを渡す
  - `frontend/src/App.vue` — 共通レイアウト（固定ナビゲーションバー、言語ドロップダウン `LanguageMenu`、860px 以下のモバイルメニュー、フッター、`<router-view />`）
  - `frontend/src/components/LanguageMenu.vue` — 言語切り替え UI（デスクトップ用ドロップダウン・モバイルドロワー用展開リスト）
  - `frontend/src/components/LocaleLink.vue` — 現在の言語プレフィックスを自動で付ける `<router-link>` ラッパー
  - `frontend/src/components/RichText.vue` — 翻訳文中の `{slot}` にリンク等を差し込む安全補間コンポーネント（`v-html` 不使用）
  - `frontend/src/index.css` — デザイントークン（Fluent 準拠。OS のライト／ダークに `light-dark()` で追従、Windows 既定アクセント `#005fb8` / `#60cdff`、角丸 4/8px、4px グリッドの余白、文字サイズ、`:lang(...)` ごとのフォント設定）とボタン等の共通クラス。色は各コンポーネントに直接書かずトークンを使う
  - `frontend/src/router/index.ts` — ルート定義（`LOCALES` ごとの `/<lang>/*` ルート、旧 URL・`/` の自動振り分け用 `LocaleRedirectView`、404）
  - `frontend/src/views/HomeView.vue` — ランディングページ（ヒーロー＋アプリ画面、画面写真と左右交互に並べた主な機能 6 つ、そのほかの機能、外観、対応ファイル、動作環境、サンプル写真のクレジット）
  - `frontend/src/views/DocsView.vue` — ドキュメント共通レイアウト（サイドバー、768px 未満のモバイルドロワー、`.docs-content` 向けグローバルスタイル）
  - `frontend/src/views/LocaleRedirectView.vue` — プレフィックス無し入口（`/`・旧 URL）で優先言語へ遷移させるコンポーネント（JS 無効環境向け言語リンク付き）
  - `frontend/src/images/` — ロゴなどサイト用の画像アセット（ES import で参照）
  - `frontend/src/assets/screenshots/` — アプリの画面写真（PNG）。撮り方と必要な画像の一覧は同じフォルダの `README.md`。`components/AppScreenshot.vue`（ドキュメントでは番号マーカー付きの `components/DocFigure.vue`）の `name` で参照し、ビルド時に幅違いの WebP（srcset）へ変換される。`<name>.<locale>.png` → `<name>.en.png` → `<name>.png` の順に解決し、`.dark.png` があればダークテーマで切り替える（`src/screenshots.ts`）。未配置の画像は開発中だけ撮影内容のメモ枠を表示し、本番では表示しない
  - `frontend/public/` — そのまま配信するファイル（`favicon.ico`、共有用画像 `og.png`、`robots.txt`）
- `backend/` — ASP.NET Core (`net10.0`) バックエンド
  - `backend/MediaDeckSite.csproj` — プロジェクト定義（`publish` 時に `frontend/dist` を `wwwroot/` へコピー）
  - `backend/Program.cs` — ASP.NET Core エントリーポイント（ForwardedHeaders、静的ファイル・SPA フォールバック、`/api/health` 等）
  - `backend/Properties/launchSettings.json` — ローカル開発起動設定（`http://localhost:5000`）
  - `backend/appsettings.json` / `backend/appsettings.Development.json` — アプリケーション設定
- `infra/` — Ubuntu 本番環境用のインフラ設定ファイル（systemd サービス定義・Nginx 設定・sudoers 設定・構築手順書）
- `mediadeck_docs_info.md` — MediaDeck 本体の機能・UI・画面構成・ドキュメント構成のまとめ（コンテンツ執筆時の一次参照資料）
- `.agents/skills/anti-slop-design/SKILL.md` — UI/UX 設計・スタイリング・デザインレビュー用のワークスペーススキル（`anti-slop-design`）
- `.github/workflows/ci.yml` — PR と develop / master への push で ESLint・Prettier・型チェック・ビルド・`dotnet build` を実行
- `.github/workflows/deploy.yml` — GitHub Actions による本番ビルド・デプロイ定義（master に入っているコミットだけを通す）

## 開発・編集上のルール

1. **日本語での記述**
   - サイト上の UI テキスト・ドキュメント本文は日本語で記述する（`prop.Width` やツール名・技術固有名詞などの識別子は原語のまま）。
2. **デザインの方向性**
   - サイトはアプリ本体（WinUI 3 / Fluent）と同じ見た目の言葉で作る（Issue #11）。OS のライト／ダーク両方で確認し、アイコン入りカードの並び・方眼背景・見出し上の小ラベル・偽のミニ UI は使わず、アプリの実画面と罫線・余白で構成する。
3. **UI・デザイン編集時のスキル適用**
   - UI の新規構築・CSS 調整・レスポンシブ改善・デザインレビューを行う場合は、ワークスペーススキル `.agents/skills/anti-slop-design/SKILL.md`（`anti-slop-design`）を読み込み、記載された設計原則・アクセシビリティ基準・品質ゲートに沿って作業する。
4. **多言語対応とドキュメントページの追加・更新**
   - 全ページに言語プレフィックス（`/<lang>/...`、スラッグは小文字統一）を付ける。`/` は `LocaleRedirectView` で優先言語へ振り分ける。旧プレフィックス無し URL（`/docs/...`・`/download` など）は、本番では nginx（`infra/mediadeck.xm-i.net.conf`）が `/ja/...`（`?lang=en` 付きは `/en/...`）へ 301 で転送する（それ以外の環境では `LocaleRedirectView` が振り分ける）。404 ページは言語ごとに `dist/<lang>/404.html` として書き出し、言語プレフィックスに合わせて返す。
   - UI 文言は `frontend/src/i18n/locales/<locale>/` の型付き TS 辞書で管理し、文中にリンクを入れる場合は連結せず `RichText` を使う。内部リンクには `<LocaleLink to="/...">` を使う。
   - ドキュメント本文（14 ページ）とプライバシーポリシーは `frontend/src/content/docs/<locale>/<slug>.md` / `frontend/src/content/pages/<locale>/privacy.md` に書く。frontmatter（`title`, `description` 等）、`::: note`、`::: figure <name>`、`::: diagram <name>` を使い、内部リンクには言語プレフィックスを書かない（ビルド時に自動付与される）。
   - ドキュメントの図版の縦横比・撮影メモ・番号マーカー座標は `frontend/src/docs/figures.ts` にだけ書く。Markdown には翻訳が必要な `alt` / `caption` / `items` だけを書く。
   - Mermaid の図は `frontend/src/docs/diagrams.ts` に登録し、Markdown からは `::: diagram <name>` に `alt` / `caption` だけを書く（キャプションの `{version}` は登録した図の `version` に置き換わる）。
   - MediaDeck 本体に DB マイグレーションが追加されたら、`frontend/src/docs/db-schema/schema.mmd`・全有効言語の `database.md`（テーブル・列の説明とバージョンごとの変更の表）を直してから `frontend/src/docs/db-schema/version.ts` を上げる（`npm run check:db-schema` が不一致を検出する）。
   - ドキュメントのページを追加・削除・並べ替えする場合は `frontend/src/docs/pages.ts` と全有効言語の `.md` を更新する（ルーター・目次・メタ情報・sitemap はここから作られる）。
   - 未翻訳フォールバックは設けず、全有効言語で全ページを揃える（`vue-tsc` と `npm run check:i18n` で検証する）。ただし更新履歴の本文だけは、本体の CHANGELOG に訳がない版（v1.1.1 以前）があるため、英語、日本語の順に注記付きでフォールバックする。更新履歴の訳は本体側の CHANGELOG を直す。
   - 画面の項目名はアプリの表示（`MediaDeck/Strings/<locale>/Resources.resw`）と同じ言葉で書く。
   - 新しい言語を追加する際は、`frontend/src/i18n/locales.ts` の `LOCALES` / `LOCALE_CONFIGS`、`frontend/src/i18n/index.ts` の `localeLoaders`、`frontend/src/i18n/locales/<locale>/`、および `frontend/src/content/{docs,pages}/<locale>/` を追加する。
   - MediaDeck 本体の仕様・機能に関する記述は `mediadeck_docs_info.md` と整合性を取り、確認できない機能や仕様を推測で追加しない。
5. **配列・インデックスアクセス**
   - `noUncheckedIndexedAccess` が有効なため、配列や Record へのインデックスアクセス時は `undefined` の可能性を考慮して型安全に扱う。
6. **プリレンダリング（SSR 相当）での注意**
   - コンポーネントの `setup` 直下やテンプレートで `window`・`document`・`localStorage` を触らない（ビルド時の Node 上で実行される）。ブラウザ専用の処理は `onMounted` 内に書く。
   - 表示言語は URL プレフィックス（`route`）を唯一の正とする。これにより SSG 時の状態混入とハイドレート不一致を防ぐ。
   - `document.title` を直接書き換えず、`seo.ts`（および `i18n/locales/<locale>/seo.ts` と Markdown frontmatter）にページのメタ情報を定義する。
7. **アクセシビリティ**
   - 各ページの本文は `<main id="main">` で囲み、ページ内の `h1` は 1 つにする（スキップリンクとページ遷移時のフォーカス移動がこれを使う）。
   - 画像には内容を表す `alt` を付け、隣に同じ文字がある装飾画像は `alt=""` にする。アイコンだけのボタンには `aria-label` を付ける。
   - 変更後は axe-core（WCAG 2.1 AA）でライト／ダーク両方の違反が 0 件であることを確認する。
8. **生成物の扱い**
   - `frontend/dist/`、`*.tsbuildinfo`、`bin/`、`obj/`、`publish/` などのビルド生成物・キャッシュは `.gitignore` 対象のためコミットしない。

## Git・デプロイ運用

- **デフォルトブランチ**: `develop`（PR は develop 向け）
- **本番へ出すブランチ**: `master`。本番へ出すときは、次の順に進める。
  1. develop から master への PR をマージする
  2. master のコミットにタグ（`v1.0.0` の形式。アプリ本体のリリースに合わせる場合は同じ版番号）を付けて push する
  - アプリ本体のリリースを公開した後に更新履歴だけを反映する場合は、タグを付けずに、Actions の Deploy を `master` から手動で実行する（更新履歴は、ビルドした時点で公開済みのリリースから作られるため）。
- **自動デプロイの注意点**: `.github/workflows/deploy.yml` により、**任意の Git タグのプッシュ（`tags: "*"`）または `workflow_dispatch` がトリガーとなって本番サーバー（`/opt/mediadeck.xm-i.net/`）へ `publish/`（ASP.NET Core 発行成果物＋`wwwroot/`）が `rsync -avz --delete` でデプロイ**されます。
  - 手動の実行で master 以外のブランチを選んだ場合と、master に入っていないコミットにタグを付けた場合は、ビルドの前にエラーで止まります。
  - タグ形式の例: `v1.0.0`, `v1.0.1`, `v1.0.2`, `v1.0.3`
  - CI では `frontend/` で `VITE_APP_ENV=production` を指定して `npm ci` → `npm run build` を実行した後、`dotnet publish backend/MediaDeckSite.csproj -c Release -o publish` を実行します。
- **禁止事項**: ユーザーからの明示的な指示がない限り、Git タグの作成・プッシュや `git push` を実行しないでください。
