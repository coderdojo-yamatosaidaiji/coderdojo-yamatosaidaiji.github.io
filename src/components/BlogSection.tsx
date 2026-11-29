import { COLORS } from "@/constants/theme";
import { BlogCard } from "@/components/BlogCard";
import { useMicroCMS } from "@/hooks/useMicroCMS";
import { BLOG_ENDPOINT, type BlogPost } from "@/types/blog";
import { BLOG_POSTS } from "@/constants/blog";
import { formatDate } from "@/lib/date";

export default function BlogSection() {
  const { data, loading, error } = useMicroCMS<BlogPost>(BLOG_ENDPOINT, {
    limit: 3,
    orders: "-publishedAt",
  });

  // microCMS未設定・取得失敗時はモックデータへフォールバック
  const posts = data ?? (error ? BLOG_POSTS : []);
  const isInitialLoading = loading && !data;

  return (
    <div className="grid grid-cols-[1fr_2fr] gap-16 items-start py-10">
      {/* Left Column */}
      <div className="sticky top-24">
        {/* Decorative quote icon */}
        <div className="mb-2">
          <svg width="32" height="28" viewBox="0 0 32 28" fill="none">
            <path
              d="M0 28V16.8C0 7.47 5.6 2.1 16.8 0L18.2 2.66C13.16 3.92 10.64 6.44 10.64 10.22H16.8V28H0ZM18.8 28V16.8C18.8 7.47 24.4 2.1 35.6 0L37 2.66C31.96 3.92 29.44 6.44 29.44 10.22H35.6V28H18.8Z"
              fill={COLORS.primary}
            />
          </svg>
        </div>

        {/* NEWS label */}
        <div className="text-xs text-[#888] tracking-[0.2em] mb-3 font-['Space_Grotesk',sans-serif]">
          （ NEWS ）
        </div>

        {/* Heading */}
        <h2 className="text-[2.5rem] font-bold text-[#1A2340] font-['Noto_Sans_JP',sans-serif] mb-8 leading-[1.2]">
          お知らせ
        </h2>

        {/* Category filter */}
        <div className="mb-10">
          <span className="inline-flex items-center gap-2 py-[0.4rem] px-4 bg-[#2B4A8F] text-white rounded-full text-[0.8rem] font-['Noto_Sans_JP',sans-serif] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7BB3FF] shrink-0" />
            お知らせ
          </span>
        </div>

        {/* VIEW button */}
        <a
          href="https://coderdojo.connpass.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 py-[0.85rem] px-7 bg-[#1A1A1A] text-white rounded-full text-[0.9rem] font-['Space_Grotesk',sans-serif] font-semibold no-underline tracking-wider"
        >
          VIEW →
        </a>
      </div>

      {/* Right Column — News List */}
      <div className="flex flex-col gap-4">
        {isInitialLoading && (
          <p className="text-sm text-[#888] font-['Noto_Sans_JP',sans-serif]">
            読み込み中...
          </p>
        )}

        {!isInitialLoading && posts.length === 0 && (
          <p className="text-sm text-[#888] font-['Noto_Sans_JP',sans-serif]">
            お知らせはまだありません。
          </p>
        )}

        {posts.map((post) => (
          <BlogCard
            key={post.id}
            label={post.category ?? "お知らせ"}
            subtitle={formatDate(post.publishedAt)}
            title={post.title}
            href={`/blog/${post.id}`}
          />
        ))}
      </div>
    </div>
  );
}
