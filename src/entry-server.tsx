import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import App from "./App";
import { SITE_INFO } from "@/constants/site";
import { setInitialData, type InitialData } from "@/lib/initialData";
import {
  buildPath,
  fetchMicroCMS,
  isMicroCMSConfigured,
  type MicroCMSResponse,
} from "@/lib/microcms";
import {
  BLOG_ENDPOINT,
  LATEST_POSTS_QUERY,
  type BlogPost,
} from "@/types/blog";

export { INITIAL_DATA_ID } from "@/lib/initialData";
export const siteUrl = SITE_INFO.url;
export const siteTitle = SITE_INFO.title;

export interface PrerenderPage {
  path: string;
  data: InitialData;
  lastmod?: string;
}

const PAGE_SIZE = 100;

async function fetchAllPosts(): Promise<BlogPost[]> {
  const posts: BlogPost[] = [];
  for (;;) {
    const { contents, totalCount } = await fetchMicroCMS<
      MicroCMSResponse<BlogPost[]>
    >(buildPath(BLOG_ENDPOINT, { limit: PAGE_SIZE, offset: posts.length }));
    posts.push(...contents);
    if (contents.length === 0 || posts.length >= totalCount) return posts;
  }
}

export async function getPages(): Promise<PrerenderPage[]> {
  if (!isMicroCMSConfigured) {
    return [
      { path: "/", data: {} },
      { path: "/works", data: {} },
    ];
  }

  const latestPath = buildPath(BLOG_ENDPOINT, LATEST_POSTS_QUERY);
  const [latest, posts] = await Promise.all([
    fetchMicroCMS(latestPath),
    fetchAllPosts(),
  ]);

  return [
    { path: "/", data: { [latestPath]: latest } },
    { path: "/works", data: {} },
    ...posts.map((post) => ({
      path: `/blog/${post.id}`,
      data: { [`${BLOG_ENDPOINT}/${post.id}`]: post },
      lastmod: post.updatedAt,
    })),
  ];
}

// React は title・meta・link を出力の先頭にまとめて出すので、そこで head と body に分ける
const HEAD_TAGS = /^(?:<title>[^<]*<\/title>|<(?:meta|link)[^>]*>)+/;

export function render({ path, data }: PrerenderPage) {
  setInitialData(data);
  const html = renderToString(
    <Router ssrPath={path}>
      <App />
    </Router>
  );
  const head = html.match(HEAD_TAGS)?.[0] ?? "";
  return { head, body: html.slice(head.length) };
}
