import type { BlogPost } from "@/types/blog";

// microCMS未設定時（開発中・環境変数未設定時）のフォールバック表示用モックデータ
export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "第1回 CoderDojo 大和西大寺 を開催しました！",
    excerpt:
      "2024年に初めてのCoderDojoを開催しました。子どもたちが熱心にScratchでゲームを作る姿がとても印象的でした。",
    content:
      "<p>2024年に初めてのCoderDojoを開催しました。子どもたちが熱心にScratchでゲームを作る姿がとても印象的でした。</p><p>次回もぜひご参加ください。</p>",
    category: "レポート",
    eyecatch: {
      url: "https://placehold.co/600x400/FAF7F2/1A1A1A?text=Event+Report",
    },
    publishedAt: "2024-06-15",
    createdAt: "2024-06-15T00:00:00.000Z",
    updatedAt: "2024-06-15T00:00:00.000Z",
  },
  {
    id: "2",
    title: "Scratchで動くゲームを作る方法",
    excerpt:
      "Scratchを使って、キャラクターが動くゲームを作る基本的な手順を解説します。初めての方でも大丈夫！",
    content:
      "<p>Scratchを使って、キャラクターが動くゲームを作る基本的な手順を解説します。</p><p>初めての方でも大丈夫！一緒に手を動かしながら学びましょう。</p>",
    category: "チュートリアル",
    eyecatch: {
      url: "https://placehold.co/600x400/0097FF/ffffff?text=Tutorial",
    },
    publishedAt: "2024-08-10",
    createdAt: "2024-08-10T00:00:00.000Z",
    updatedAt: "2024-08-10T00:00:00.000Z",
  },
  {
    id: "3",
    title: "CoderDojoって何？参加前に知っておきたいこと",
    excerpt:
      "CoderDojoは「教える場」ではなく「作る場」です。子どもたちが自由に作りたいものを作れる場所について紹介します。",
    content:
      "<p>CoderDojoは「教える場」ではなく「作る場」です。</p><p>子どもたちが自由に作りたいものを作れる場所について紹介します。</p>",
    category: "紹介",
    eyecatch: {
      url: "https://placehold.co/600x400/FFE135/1A1A1A?text=About+CoderDojo",
    },
    publishedAt: "2024-05-01",
    createdAt: "2024-05-01T00:00:00.000Z",
    updatedAt: "2024-05-01T00:00:00.000Z",
  },
];
