import { SITE_INFO } from "@/constants/site";

interface PageMetaProps {
  title?: string;
  description?: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

export default function PageMeta({
  title,
  description = SITE_INFO.description,
  path,
  image = `${SITE_INFO.url}/ogp.png`,
  type = "website",
}: PageMetaProps) {
  const fullTitle = `${title ?? SITE_INFO.title} | ${title ? SITE_INFO.title : SITE_INFO.tagline}`;
  const url = `${SITE_INFO.url}${path}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:site_name" content={SITE_INFO.title} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="ja_JP" />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  );
}
