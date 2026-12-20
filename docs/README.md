# docs/

CoderDojo 大和西大寺のサイトの仕様と、調べて分かったことの置き場です。AI コーディングツール（Claude Code など）と自分が、あとから読み返すために書きます。

このフォルダはリポジトリに入れる。コードを変えたら手で更新する。

実装の手順や作業ログは書かない。「このサイトが何であるか（What）」を書く。

## 構成

```
docs/
├─ README.md                # 本ファイル
├─ specs/
│  ├─ glossary.md           # 用語集
│  ├─ site.md               # サイトの構成（ページ・セクション・データの出どころ・お知らせの取得）
│  ├─ design.md             # 見た目のきまり（4色・ドット文字・枠と影）
│  └─ local-environment.md  # ローカル環境とデプロイ
├─ explainers/              # ブラウザで開く図解（必要になったら作る）
└─ issues/                  # issue ごとの引き継ぎメモ（必要になったら作る）
```

explainers と issues は、中身ができたときに作る（空のフォルダは git に残らない）。

issues は例外的に作業の状態を書く。ファイル名は `<issue番号>-<短い英語名>.md`。作業が終わったら、残す価値のあることを specs に移して消す。

explainers は specs の内容を図にしたもの。食い違ったら specs を正とする。

## 参照する順序の目安

1. [`specs/glossary.md`](./specs/glossary.md) — 用語
2. [`specs/site.md`](./specs/site.md) — 全体の構成
3. 見た目を触るなら [`specs/design.md`](./specs/design.md)、動かす・出すなら [`specs/local-environment.md`](./specs/local-environment.md)

## 更新ルール

- コードと食い違っていたら、コードが正しい。気づいたらこちらを直す。
- 文書は日本語で書く。
- 図はテキストアートではなく Mermaid を使う。
- コードの場所は `src/...` のようにリポジトリのルートからのパスで書く。
- サイトに出す文言（説明文・FAQ・開催情報など）の正本は `src/constants/`。ここには写さず、どこにあるかと決めた理由だけを書く。
