import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Section } from "@/components/Section";
import { RichContent } from "@/components/RichContent";
import { useMicroCMSItem } from "@/hooks/useMicroCMS";
import { BLOG_ENDPOINT, type BlogPost } from "@/types/blog";
import { BLOG_POSTS } from "@/constants/blog";
import { formatDate } from "@/lib/date";
import { SECTION_IDS } from "@/constants/sectionIds";

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const { data, loading, error } = useMicroCMSItem<BlogPost>(
    BLOG_ENDPOINT,
    id ?? ""
  );

  // microCMS未設定・取得失敗時はモックデータへフォールバック
  const fallbackPost = BLOG_POSTS.find((item) => item.id === id);
  const post = data ?? (error ? fallbackPost : undefined);
  const isInitialLoading = loading && !data && !error;

  return (
    <div className="min-h-screen w-full">
      <Header />

      <Section bg="bg-white" className="py-16">
        <div className="max-w-[766px] mx-auto">
          <Link
            href={`/#${SECTION_IDS.blog}`}
            className="inline-flex items-center gap-2 text-sm text-[#888] no-underline font-['Space_Grotesk',sans-serif] mb-8"
          >
            ← お知らせ一覧へ戻る
          </Link>

          {isInitialLoading && (
            <p className="text-sm text-[#888] font-['Noto_Sans_JP',sans-serif]">
              読み込み中...
            </p>
          )}

          {!isInitialLoading && !post && (
            <p className="text-base text-[#1A1A1A] font-['Noto_Sans_JP',sans-serif]">
              記事が見つかりませんでした。
            </p>
          )}

          {post && (
            <article>
              <div className="mb-6">
                <span className="inline-flex items-center gap-2 py-[0.4rem] px-4 bg-[#2B4A8F] text-white rounded-full text-[0.8rem] font-['Noto_Sans_JP',sans-serif] font-medium">
                  {post.category ?? "お知らせ"}
                </span>
              </div>

              <h1 className="text-[2rem] md:text-[2.5rem] font-bold text-[#1A2340] font-['Noto_Sans_JP',sans-serif] mb-4 leading-[1.3]">
                {post.title}
              </h1>

              <p className="text-sm text-[#888] tracking-[0.1em] mb-8 font-['Space_Grotesk',sans-serif]">
                {formatDate(post.publishedAt)}
              </p>

              {post.eyecatch?.url && (
                <img
                  src={post.eyecatch.url}
                  alt={post.title}
                  className="w-full rounded-[10px] mb-10 object-cover"
                />
              )}

              <RichContent
                html={post.content}
                className="rich-content font-['Noto_Sans_JP',sans-serif] text-[#333333] leading-[1.8]"
              />
            </article>
          )}
        </div>
      </Section>

      <Footer />
    </div>
  );
}
