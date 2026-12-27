import { BlogCard } from "@/components/BlogCard";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { useMicroCMS } from "@/hooks/useMicroCMS";
import {
  BLOG_ENDPOINT,
  LATEST_POSTS_QUERY,
  type BlogPost,
} from "@/types/blog";
import { BLOG_POSTS } from "@/constants/blog";

export default function BlogSection() {
  const { data, loading, error } = useMicroCMS<BlogPost>(
    BLOG_ENDPOINT,
    LATEST_POSTS_QUERY
  );

  const posts = data ?? (error ? BLOG_POSTS : []);
  const isInitialLoading = loading && !data;

  return (
    <>
      <SectionHeading en="NEWS" ja="お知らせ" />

      {isInitialLoading && <p className="text-sm text-ink-soft">読み込み中...</p>}

      {!isInitialLoading && posts.length === 0 && (
        <p className="text-sm text-ink-soft">お知らせはまだありません。</p>
      )}

      {posts.length > 0 && (
        <ul className="flex flex-col gap-4">
          {posts.map((post) => (
            <Reveal as="li" key={post.id}>
              <BlogCard
                title={post.title}
                category={post.category ?? "お知らせ"}
                publishedAt={post.publishedAt}
                href={`/blog/${post.id}`}
              />
            </Reveal>
          ))}
        </ul>
      )}
    </>
  );
}
