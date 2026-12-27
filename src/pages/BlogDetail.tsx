import { useEffect } from "react";
import { Link, useParams } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageMeta from "@/components/PageMeta";
import { Section } from "@/components/Section";
import { RichContent } from "@/components/RichContent";
import { useMicroCMSItem } from "@/hooks/useMicroCMS";
import { BLOG_ENDPOINT, type BlogPost } from "@/types/blog";
import { BLOG_POSTS } from "@/constants/blog";
import { formatDate } from "@/lib/date";
import { toPlainText } from "@/lib/text";
import { SECTION_IDS } from "@/constants/sectionIds";
import { BACK_LINK, CARD, TAG } from "@/lib/styles";

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  const { data, loading, error } = useMicroCMSItem<BlogPost>(
    BLOG_ENDPOINT,
    id ?? ""
  );

  const fallbackPost = BLOG_POSTS.find((item) => item.id === id);
  const post = data ?? (error ? fallbackPost : undefined);
  const isInitialLoading = loading && !data && !error;

  return (
    <div className="flex min-h-screen w-full flex-col">
      {post && (
        <PageMeta
          title={post.title}
          description={post.excerpt || toPlainText(post.content, 120)}
          path={`/blog/${post.id}`}
          image={post.eyecatch?.url}
          type="article"
        />
      )}
      <Header />

      <Section className="py-16 md:py-24">
        <div className="mx-auto max-w-[766px]">
          <Link href={`/#${SECTION_IDS.blog}`} className={`${BACK_LINK} mb-10`}>
            ← お知らせ一覧へ戻る
          </Link>

          {isInitialLoading && <p className="text-sm text-ink-soft">読み込み中...</p>}

          {!isInitialLoading && !post && <p>記事が見つかりませんでした。</p>}

          {post && (
            <article className={`${CARD} p-6 md:p-12`}>
              <div className="mb-4 flex items-center gap-3">
                <time
                  dateTime={post.publishedAt}
                  className="font-dot text-base tracking-normal text-ink-soft"
                >
                  {formatDate(post.publishedAt)}
                </time>
                <span className={TAG}>{post.category ?? "お知らせ"}</span>
              </div>

              <h1 className="mb-8 text-[28px] leading-[1.5] font-bold [word-break:auto-phrase] md:text-4xl">
                {post.title}
              </h1>

              {post.eyecatch?.url && (
                <img
                  src={post.eyecatch.url}
                  alt=""
                  className="mb-10 w-full border-2 border-ink object-cover"
                />
              )}

              <RichContent
                html={post.content}
                className="rich-content leading-[1.9]"
              />
            </article>
          )}
        </div>
      </Section>

      <Footer />
    </div>
  );
}
