# 用語集

## CoderDojo の用語

| 用語 | 説明 | コード上の名前 |
| --- | --- | --- |
| CoderDojo | 子どもがプログラミングなどに取り組む、非営利のコミュニティ。2011年にアイルランドで始まった | — |
| Dojo | 各地で開かれる CoderDojo の1つ1つ。CoderDojo 大和西大寺もその1つで、2024年に始まった | `DOJO_DATA`（`src/constants/dojo.ts`） |
| チャンピオン | Dojo を立ち上げて運営する人 | — |
| メンター | 子どもの活動を手伝う大人。教えるのではなく、やりたいことを支える | — |
| ニンジャ | CoderDojo に参加する子どもの呼び名。サイトでは使わず「子どもたち」「生徒さん」と書いている | — |
| connpass | 開催の案内と申し込みを受け付けるイベント管理サービス。グループ `coderdojo-nara-ikoma` が奈良県内の Dojo の案内をまとめて出している | `EXTERNAL_LINKS.connpass` / `ACCESS_INFO.connpassUrl` |
| CoderDojo Japan | 日本の CoderDojo の窓口。全国の Dojo の地図を出している | `EXTERNAL_LINKS.coderDojoJapan` / `EXTERNAL_LINKS.coderDojoMap` |

## サイトの用語

詳しくは [`site.md`](./site.md)。

| 用語 | 説明 | コード上の名前 |
| --- | --- | --- |
| セクション | トップページを縦に区切った区画。ヘッダーのメニューからアンカー（`/#about` など）で飛ぶ | `Section` / `SECTION_IDS` |
| メインビジュアル | トップの最初の1画面。「今日は、なにつくる？」の見出し | `MainVisualSection` |
| 活動内容 | マインクラフト・スクラッチ・ロボット・その他の4つの取り組み | `ACTIVITY_FEATURES` |
| FAQ | よくある質問。活動内容のセクションの下に出す | `FAQ_ITEMS` |
| 作品 | 生徒さんの作品。トップに3件、`/works` に全件。画面の見出しは「WORKS／生徒さんの作品」、メニューは「作品紹介」 | `WORKS` / `WorkCard` |
| お知らせ | microCMS のブログ記事。画面の見出しは「NEWS／お知らせ」、セクションの id は `blog` | `BlogPost` / `BLOG_ENDPOINT`（`blogs`） |
| サンプル記事 | microCMS から取れなかったときに代わりに出すお知らせ3件 | `BLOG_POSTS`（`src/constants/blog.ts`） |
| 開催情報 | 会場・開催日程・参加費・対象年齢 | `ACCESS_INFO` |
| 押せる見た目 | 太い枠とずらした影を持ち、ホバーで浮く部品（ボタン・カード） | `PRESSABLE`（`src/lib/styles.ts`） |
