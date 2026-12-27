import type { MicroCMSQuery } from "@/lib/microcms";
import type { MicroCMSImage, MicroCMSListContent } from "@/types/microcms";

// microCMSの「ブログ」APIのスキーマは未確定のため、
// 一般的な構成（タイトル / リッチエディタ本文 / アイキャッチ / カテゴリ）を仮定義。
// 実際のスキーマが決まったらフィールド名をあわせて調整する。
export interface BlogPost extends MicroCMSListContent {
  title: string;
  /** リッチエディタで入力されたHTML本文 */
  content: string;
  /** 一覧カード用の抜粋テキスト（フィールドが無ければ本文から生成してもよい） */
  excerpt?: string;
  category?: string;
  eyecatch?: MicroCMSImage;
}

// microCMS上のAPIエンドポイント名（仮）
export const BLOG_ENDPOINT = "blogs";

export const LATEST_POSTS_QUERY: MicroCMSQuery = {
  limit: 3,
  orders: "-publishedAt",
};
