# 見た目のきまり

2026-12 に作り直した（PR #4「サイトのデザインを4色とドット文字で作り直す」）。

- 色・影・フォントのトークンは `src/index.css` の `@theme`。
- 何度も使うクラスの組み合わせは `src/lib/styles.ts` の定数にまとめている。

## 色

使う色は4つに絞っている。

| トークン | 値 | 使いどころ |
| --- | --- | --- |
| `ink` | `#1a1a1a` | 文字・枠線・影。WORKS のセクションとフッターの背景 |
| `ink-soft` | `#5a5a64` | 補足の文字（日付・説明文・FAQ の答え） |
| `paper` | `#f2f2f5` | ページの背景 |
| `brand` | `#0097ff` | メインビジュアルの見出し・主ボタン・強調・番号 |

このほかに、カードとヘッダーの地に白を使う。フッターでは白の透明度違い（`white/70` など）で文字の濃さを分ける。

## 文字

| 用途 | フォント | Tailwind |
| --- | --- | --- |
| 本文・日本語の見出し | Zen Kaku Gothic New | `font-sans`（既定） |
| 英字の見出し・日付・番号・記号 | DotGothic16 | `font-dot` |

- フォントは `index.html` で Google Fonts から読む。
- 本文は太さ 500、字間 0.1em、行間 1.8（`src/index.css` の `body`）。ドット文字は字間を 0 にする（`tracking-normal`）。
- ドット文字を太くするときは `dot-bold` を使う。1/16em ずつずらした影を3つ重ねて太く見せている。**大きさは 16px の倍数にする**。そうしないとドットの格子と重ねる幅が合わず、にじむ。
- 日本語は `[word-break:auto-phrase]` で文節ごとに折り返す。対応していないブラウザでは普通の折り返しになる。

## 枠と影

- 枠は `border-2 border-ink`。
- 影はぼかさず、右下にずらすだけ。

| トークン | ずらす幅 | 使いどころ |
| --- | --- | --- |
| `shadow-hard-sm` | 2px | ヘッダーのロゴ・小さいボタン |
| `shadow-hard-md` | 3px | 小さいボタンのホバー |
| `shadow-hard` | 4px | カード・ボタン |
| `shadow-hard-lg` | 6px | カード・ボタンのホバー |

押せる部品（`PRESSABLE`）は、ホバーで左上に 2px 動き、影が 4px から 6px になる。

### `src/lib/styles.ts` の定数

| 定数 | 中身 |
| --- | --- |
| `BUTTON_PRIMARY` | 青地に白文字の押せるボタン |
| `BUTTON_SECONDARY` | 白地に黒文字の押せるボタン |
| `CARD` | 枠と影のある白いカード（押せない） |
| `CARD_LINK` | 押せるカード（お知らせの一覧の行） |
| `TAG` | 小さな枠付きのラベル（カテゴリ・作品のツール） |
| `BACK_LINK` | 「← 戻る」の文字リンク |

### 黒い背景の上の影

WORKS のセクション（背景が `ink`）では、影が見えるように影の色を青にする（`shadow-brand`）。

- Tailwind v4 は `@theme` の影の色を差し替えられるので、`shadow-hard` と `shadow-brand` を並べると青い影になる。
- `cn()`（tailwind-merge）を通すと、どちらも影のクラスとみなされて片方が消える。そのため文字列で連結している（`src/components/WorkCard.tsx`・`src/components/WorksSection.tsx`）。

## 見出し

- セクションの見出しは `src/components/SectionHeading.tsx`。小さい日本語（`h2`。`/works` では `h1`）を右寄せで置き、その下に大きな英字をドット文字で置く。英字は `aria-hidden` で、読み上げは日本語だけ。
- メインビジュアルの「今日は、なにつくる？」は、1文字ずつ大きさと傾きを変えて並べる（`src/components/MainVisualSection.tsx` の `HEADING_CHARS`）。読み上げ用に `h1` へ `aria-label` を付け、1文字ずつの要素は `aria-hidden` にしている。
- メインビジュアルの見出しは画面幅に合わせて縮む。基準の大きさは `sm` 以上で最大 96px で、1文字ずつその 0.55〜2.2 倍にする（14px より小さくはしない）。

## 動き

- メインビジュアルの「SCROLL ▼」の ▼ は `pixel-hop` でカクッと上下する（`steps(1)` で中間を補わない）。`motion-safe:` を付けているので、OS で「視差効果を減らす」を選んでいると動かない。
- ページ内の移動は `html { scroll-behavior: smooth }` でなめらかにスクロールする。
- 動きは [andmade.jp](https://andmade.jp/) を参考にした。イージングは `--ease-out-expo`（`cubic-bezier(0.16, 1, 0.3, 1)`）を基本にする。定義は `src/index.css`。
- 下に挙げる動きはすべて、「視差効果を減らす」を選んでいると動かず、最初から表示される。

### メインビジュアル

- 読み込み時に「今日は、なにつくる？」が1文字ずつ上から落ちてくる（`mv-char`。`steps(4)` でカクカク動かす）。そのあと、説明文と「SCROLL」が順にフェードインする（`mv-fade`。遅れは `--mv-delay`）。
- スクロールすると、メインビジュアル全体が薄くなって消え、中身は少し遅れて下へずれる（`mv`・`mv-drift`。`animation-timeline` で動かす）。`animation-timeline` に対応していないブラウザでは消えない。

### スクロールで出てくる要素

- `src/components/Reveal.tsx` で包む。画面に入ると下からフェードインする。動くのは最初の1回だけで、一度出たあとは画面から出て戻ってきても表示したまま動かない。
- 判定は `src/hooks/useScrollAnimation.ts` の IntersectionObserver。画面の下 10% より上に入ったら要素に `data-revealed` を付け、監視をやめる。CSS は `data-revealed` の有無で見た目を切り替える。
- 同時に画面に入った要素は、90ms ずつ遅らせて順に出す（最大 450ms）。
- `Reveal` の中では次のクラスも使える。`move={false}` にすると、`Reveal` 自身は動かず中の要素だけが動く。

| クラス | 動き | 使いどころ |
| --- | --- | --- |
| `reveal-wipe` | 左から右へ切り抜いて出す | セクション見出しの日本語 |
| `reveal-char` | 1文字ずつ出す（`--char-index` で順番を指定） | セクション見出しの英字 |

- 押せる部品（`PRESSABLE` を使うボタン・カード）には `Reveal` を直接付けず、外側の要素（`li` や `div`）を `Reveal` にする。`Reveal` の `transition` でホバーの動きが上書きされてしまうため。

## レイアウト

- 中身の最大幅は `max-w-300`（1200px）、左右の余白は `clamp(1rem,4vw,2rem)`。`Section`・`Header`・`Footer` で同じ値を使う。
- ヘッダーは上に貼り付く（sticky）。高さは 4.125rem（`h-16` と下線 2px）。メインビジュアルの高さ `100svh - 4.125rem` はこれに合わせているので、ヘッダーの高さを変えたらメインビジュアルも直す。
- ヘッダーのメニューは `lg` 以上で横に並べ、それより狭いとハンバーガーメニューにする。「参加申し込み」のボタンは `sm` 未満ではハンバーガーメニューの中だけに出す。
