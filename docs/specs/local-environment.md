# ローカル環境とデプロイ

## リポジトリ

| remote | リポジトリ | 内容 |
| --- | --- | --- |
| `origin` | koshiro00/CoderDojo_YamatoSaidaiji | 今のサイト。PR はここの `main` に出す |
| `upstream` | Zassou-Syk/CoderDojo_YamatoSaidaiji_arXiv | 元のリポジトリ。取得してある `upstream/main` は、静的な `index.html` だけだった頃（React で作り直す前）で止まっている |

作業ブランチは `main` から切り、`origin` に push して PR を出す。

サイト以外に、次のものも入っている。

| 場所 | 中身 |
| --- | --- |
| `Poster/` | 開催のポスター（PDF） |
| `logo_aoniyoshi_nara.png` | ロゴ画像。サイトでは使っていない |

## 必要なもの

- Node 22（手元は v22.23.4）と pnpm 10。バージョンを固定するファイル（`.nvmrc` など）は無い。
- 環境変数はリポジトリのルートの `.env.local` に置く（`.gitignore` 済み）。

| 変数 | 内容 |
| --- | --- |
| `VITE_MICROCMS_SERVICE_DOMAIN` | microCMS のサービスドメイン |
| `VITE_MICROCMS_API_KEY` | microCMS の API キー。ブラウザに出るので GET だけのキーにする |

無くても起動する。その場合、お知らせはサンプル記事になる（[`site.md`](./site.md) の「お知らせ」）。

## コマンド

| コマンド | 内容 |
| --- | --- |
| `pnpm install` | 依存を入れる |
| `pnpm dev` | 開発サーバー（Vite。既定は `localhost:5173`） |
| `pnpm build` | `tsc -b` で型を確かめてから `dist/` にビルドする |
| `pnpm lint` | ESLint |
| `pnpm preview` | `dist/` を手元で配る |
| `pnpm run deploy` | ビルドしてから `wrangler deploy` |

- **`pnpm deploy` と打たない**。pnpm 自体の `deploy` コマンド（workspace 用）が動き、`package.json` のスクリプトは動かない。必ず `pnpm run deploy`。
- テストと CI は無い。変更を確かめるのは `pnpm build` と `pnpm lint`、それと画面を開いて見ること。

## デプロイ（Cloudflare Workers）

本番もプレビューも、Cloudflare Workers Builds が GitHub から自動でビルドして出す。PR ごとにプレビューの URL ができる。手元からは `pnpm run deploy` でも出せる。

- Build command は Cloudflare 側で `pnpm run build` に設定してある（本番・プレビューとも。PR #3）。`wrangler.jsonc` があると Cloudflare が設定を自動で作らないので、この設定が要る。

設定は `wrangler.jsonc`。Worker 名は `coderdojo-yamatosaidaiji`。

- Worker のコードは無く、`dist/` を静的アセットとして配るだけ。
- `assets.not_found_handling: "single-page-application"`：無いパスには `index.html` を返す。`/works` や `/blog/:id` を直接開いても表示できるのはこのため。代わりに、存在しないパスも HTTP 200 で返り、404 の画面は React が出す。
- `previews: {}`：ブランチごとのプレビュー（`npx wrangler preview`）に必要。中身は空でよい。
- `observability.enabled: true`：Workers のログを有効にしている。
- `VITE_` の環境変数は**ビルドした時点で JS に埋め込まれる**。ビルドする場所に置く（手元なら `.env.local`、Workers Builds ならビルド用の変数）。Worker が動くときの変数に入れても効かない。
