export const WORKS = [
  {
    id: 1,
    title: "猫が主人公のアドベンチャーゲーム",
    author: "はるきくん",
    age: 10,
    tool: "Scratch",
    description:
      "Scratchで作った、猫が謎を解きながら進むアドベンチャーゲームです。ステージは全3面あります。",
    thumbnail: "https://placehold.co/400x300/E4E4EA/1A1A1A?text=Scratch+Game",
    publishedAt: "2025-11-15",
  },
  {
    id: 2,
    title: "自己紹介ウェブサイト",
    author: "さくらさん",
    age: 13,
    tool: "HTML/CSS",
    description:
      "初めてHTMLとCSSで作った自己紹介サイト。好きなアニメやゲームを紹介しています。",
    thumbnail: "https://placehold.co/400x300/E4E4EA/1A1A1A?text=HTML+Site",
    publishedAt: "2025-12-03",
  },
  {
    id: 3,
    title: "じゃんけんゲーム",
    author: "けんとくん",
    age: 12,
    tool: "Python",
    description:
      "Pythonで作ったじゃんけんゲーム。コンピューターと対戦できます。勝率も記録されます。",
    thumbnail: "https://placehold.co/400x300/E4E4EA/1A1A1A?text=Python+Game",
    publishedAt: "2026-01-20",
  },
];

export type Work = (typeof WORKS)[number];
