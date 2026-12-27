# サイトの構成

用語は [`glossary.md`](./glossary.md) を参照。パスはリポジトリのルートから。

## 技術の構成

| 役割 | 使っているもの |
| --- | --- |
| 画面 | React 19 + TypeScript |
| ビルド | Vite 8。`@` が `src/` を指す（`vite.config.ts`・`tsconfig.app.json`） |
| スタイル | Tailwind CSS v4。設定ファイルは無く、色・影・フォントは `src/index.css` の `@theme` に書く |
| ルーティング | wouter（`src/App.tsx`） |
| お知らせの記事 | microCMS。ビルドのときと、ブラウザで開いたときに API を呼ぶ（サーバーは無い） |
| 配信 | GitHub Pages。PR のプレビューは Cloudflare Workers（[`local-environment.md`](./local-environment.md)） |

## ページ

| パス | 中身 | コード |
| --- | --- | --- |
| `/` | トップ。メインビジュアルと5つのセクション | `src/pages/Home.tsx` |
| `/works` | 作品の一覧（全件） | `src/pages/Works.tsx` |
| `/blog/:id` | お知らせの本文 | `src/pages/BlogDetail.tsx` |
| それ以外 | 404 の画面 | `src/pages/NotFound.tsx` |

- 共通のレイアウトは無く、各ページが `Header` と `Footer` を自分で置く。
- 無いパスには中身の無い `404.html` が HTTP 404 で返り、React が画面を出す。
- `/works` と `/blog/:id` は、開いたときにページの先頭へスクロールする。

## 事前の HTML 化

検索エンジンや SNS が JS を動かさなくても中身を読めるように、`pnpm build` の最後に各ページを HTML にする。

- `scripts/prerender.mjs` が、`src/entry-server.tsx` でページを描いて `dist/` に書き出す。対象は `/`・`/works` と、microCMS にある記事すべて（`/blog/:id`）。`sitemap.xml`・`robots.txt`・`404.html` もここで作る。
- ページを増やしたら、`src/App.tsx` と `src/entry-server.tsx` の `getPages` の両方に足す。
- `title`・`description`・`canonical`・OGP は `src/components/PageMeta.tsx`。各ページが自分で置く。OGP の画像は `public/ogp.png`（記事はアイキャッチがあればそれ）。
- 描くのに使った microCMS のデータは HTML に埋め込む（`#initial-data`）。ブラウザは `#root` の `data-prerendered` が今のパスと同じならその HTML を引き継ぎ、違えば最初から描く（`src/main.tsx`）。
- microCMS につながらないと、ビルドは失敗する。環境変数が無いときは記事を作らずに続ける。
- 記事を公開しても、ビルドし直すまでは `/blog/:id` の HTML は無い。その間に開くと HTTP 404 で返るが、画面には React が記事を出す。

## トップページのセクション

上から順に並ぶ。メニュー（`src/constants/nav.ts`）とセクションの id は `src/constants/sectionIds.ts` の `SECTION_IDS` で揃えている。

| id | メニューの文言 | 見出し（英） | 見出し（日） | コンポーネント | 中身の正本 |
| --- | --- | --- | --- | --- | --- |
| `main-visual` | — | — | — | `MainVisualSection` | `SITE_INFO` |
| `about` | CoderDojoとは | ABOUT | CoderDojoとは | `AboutSection` | コンポーネントに直接 |
| `activities` | 活動内容 | ACTIVITIES | 活動内容 | `ActivitiesSection` | `ACTIVITY_FEATURES`・`FAQ_ITEMS` |
| `works` | 作品紹介 | WORKS | みんなの作品 | `WorksSection` | `WORKS`（先頭3件） |
| `blog` | お知らせ | NEWS | お知らせ | `BlogSection` | microCMS（[下](#お知らせmicrocms)） |
| `access` | アクセス | ACCESS | アクセス・開催情報 | `AccessSection` | `ACCESS_INFO` |

コンポーネントは `src/components/`、定数は `src/constants/`。WORKS のセクションだけ背景が黒（`bg-ink`）。

### メニューからセクションへの移動

```mermaid
flowchart TD
  A[メニューを押す] --> B{今のページに<br>その id がある?}
  B -- ある --> C[その位置へなめらかにスクロール]
  B -- ない --> D["/#id へ移動"]
  D --> E[Home が開いたときに hash を読み<br>その位置へすぐ飛ぶ]
```

- 判定は `src/components/Header.tsx` の `handleNavClick`、hash を読むのは `src/pages/Home.tsx`。
- `/works` と `/blog/:id` の「戻る」リンクも `/#works`・`/#blog` を指していて、同じ仕組みで元の位置に戻る。

## データの出どころ

| 表示 | 正本 | 備考 |
| --- | --- | --- |
| サイト名・説明・連絡先メール | `src/constants/site.ts` の `SITE_INFO` | 説明はフッターに出る |
| 外部リンク | `src/constants/site.ts` の `EXTERNAL_LINKS` | connpass の URL は `ACCESS_INFO.connpassUrl` にも同じものがあり、2か所で持っている |
| 活動内容 | `src/constants/activities.ts` | |
| FAQ | `src/constants/faq.ts` | |
| 作品 | `src/constants/works.ts` の `WORKS` | 今は0件で、トップと `/works` に「準備中」と出す（`src/components/WorksComingSoon.tsx`）。`WORKS` に足すと一覧に切り替わる |
| お知らせ | microCMS の `blogs` | 2026-12-20 の時点で記事は0件。取れないときは `src/constants/blog.ts` のサンプル記事（これも仮） |
| 開催情報・地図 | `src/constants/access.ts` | 地図は Google マップの埋め込み。埋め込みの URL は仮のものらしく、地図が出ないことがある |
| 奈良県内の Dojo（フッター） | `src/constants/dojo.ts` | `highlight: true`（大和西大寺自身）を除いて出す。`active: false` には「休止中」と付ける。`founded`・`schedule`・`venue` は今は画面に出していない |

## お知らせ（microCMS）

取得は `src/hooks/useMicroCMS.ts`。一覧は `useMicroCMS`、1件は `useMicroCMSItem`。API を呼ぶ処理は `src/lib/microcms.ts`。

- ブラウザから `https://<サービスドメイン>.microcms.io/api/v1/<エンドポイント>` を、`X-MICROCMS-API-KEY` ヘッダー付きで直接呼ぶ。
- **API キーはビルドした JS に入り、誰でも読める**。`VITE_` で始まる環境変数は Vite がブラウザ向けのコードに埋め込むため。microCMS 側で GET だけを許可したキーを使う。
- 記事の型は `src/types/blog.ts`。microCMS のスキーマが決まっていないので、タイトル・本文（HTML）・抜粋・カテゴリ・アイキャッチを仮に置いている。エンドポイント名 `blogs` も仮。
- トップでは新しい順に3件（`limit=3`、`orders=-publishedAt`）。お知らせの全件の一覧ページは無い。
- 一覧のカードに出すのは日付・カテゴリ・タイトルだけ。抜粋（`excerpt`）は今はどこにも出していない。アイキャッチは本文のページだけで出す。
- カテゴリが空なら「お知らせ」と出す。
- 日付は、見る場所やビルドする場所によらず日本時間で出す（`src/lib/date.ts`）。

### 取れなかったとき

```mermaid
flowchart TD
  A[お知らせを取りにいく] --> B{環境変数が<br>2つともある?}
  B -- ない --> F[エラー扱い]
  B -- ある --> C[microCMS に GET]
  C -- 成功 --> D[取れた記事を出す<br>0件なら「お知らせはまだありません。」]
  C -- 失敗 --> F
  F --> G[サンプル記事を出す]
```

- 事前に HTML にしたページでは、取れなくても埋め込んだ記事を出し続ける。
- 本文のページも同じで、microCMS から取れなければサンプル記事から同じ id を探す。そのため、**microCMS を繋いでいても `/blog/1`〜`/blog/3` を開くとサンプル記事が出る**（microCMS に無い id は 404 になり、それが失敗として扱われるため）。

### 本文の HTML

- `src/components/RichContent.tsx` で DOMPurify にかけてから、html-react-parser で React の要素にする。
- DOMPurify は既定で `target` 属性を消すが、microCMS のリッチエディタは `target="_blank"` のリンクを出すので、`target` だけ追加で許可している（`src/lib/sanitizeHtml.ts`）。
- 見出し・リスト・引用などの見た目は `src/index.css` の `.rich-content`。

## エラーのとき

`src/components/ErrorBoundary.tsx` が全体を包み、描画中に例外が出たらメッセージをそのまま画面に出す。

## 残っているが使っていないもの

- `src/components/ui/`：shadcn/ui の部品が 49 個ある。アプリから直接使っているのは `sonner`（`Toaster`）と `tooltip`（`TooltipProvider`）だけ。`package.json` の Radix などの依存の多くはこの部品のためのもの。
- `src/hooks/` の `useMobile`・`useComposition`・`usePersistFn` は `src/components/ui/` の部品からだけ使われている。
- `ThemeProvider`：`switchable` を渡していないので、常にライトのまま。ダークへの切り替えは使っていない。
- `tsconfig.app.json` の `include` にある `srcqa` は、存在しないフォルダ。
