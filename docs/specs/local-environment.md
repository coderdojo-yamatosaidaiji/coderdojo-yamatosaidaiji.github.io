# ローカル環境とデプロイ

## リポジトリ

| remote | リポジトリ | 内容 |
| --- | --- | --- |
| `origin` | coderdojo-yamatosaidaiji/coderdojo-yamatosaidaiji.github.io | 今のサイト。PR はここの `main` に出す |
| `upstream` | Zassou-Syk/CoderDojo_YamatoSaidaiji_arXiv | 元のリポジトリ。取得してある `upstream/main` は、静的な `index.html` だけだった頃（React で作り直す前）で止まっている |

作業ブランチは `main` から切り、`origin` に push して PR を出す。

サイト以外に、次のものも入っている。

| 場所 | 中身 |
| --- | --- |
| `Poster/` | 開催のポスター（PDF） |
| `logo_aoniyoshi_nara.png` | ロゴ画像。サイトでは使っていない |

## 必要なもの

- Node 22 と pnpm 10。Node のバージョンは `.node-version` で固定している。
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
| `pnpm build` | `tsc -b` で型を確かめてから `dist/` にビルドし、各ページを事前に HTML にする（[`site.md`](./site.md) の「事前の HTML 化」） |
| `pnpm lint` | ESLint |
| `pnpm preview` | `dist/` を手元で配る |

- テストは無い。CI はデプロイのときだけ動く。変更を確かめるのは `pnpm build` と `pnpm lint`、それと画面を開いて見ること。

## デプロイ（GitHub Pages）

本番は `https://coderdojo-yamatosaidaiji.github.io/`。`.github/workflows/deploy.yml` がビルドして出す。URL の正本は `src/constants/site.ts` の `SITE_INFO.url`。

```mermaid
flowchart LR
  A[main に push] --> D[GitHub Actions]
  B[microCMS で記事を公開] -- "Webhook（イベント名 microcms）" --> D
  C[Actions の画面から手動実行] --> D
  D --> E[pnpm lint・pnpm build] --> F[GitHub Pages]
```

- 動くのは `coderdojo-yamatosaidaiji/coderdojo-yamatosaidaiji.github.io` だけ。ほかのリポジトリではスキップする。
- リポジトリの設定で、次の2つが要る。
  - Settings → Pages の Source を「GitHub Actions」にする。
  - Settings → Secrets and variables → Actions に `VITE_MICROCMS_SERVICE_DOMAIN` と `VITE_MICROCMS_API_KEY` を入れる。無いとサンプル記事が本番に出るので、デプロイを失敗させている。
- GitHub Pages は `/works` に `works.html` を返す（末尾の `/` は付かない）。無いパスには `404.html` を HTTP 404 で返す。
- PR ごとのプレビューは無い。以前は Cloudflare Workers で出していたが、2026-12-27 にやめた。
- Google Search Console の所有権は、`index.html` の `google-site-verification` のタグで確認している。消すと確認が外れる。

`VITE_` の環境変数は**ビルドした時点で JS に埋め込まれる**。ビルドする場所に置く（手元なら `.env.local`、GitHub Actions なら Secrets）。
