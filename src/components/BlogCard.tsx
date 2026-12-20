import { Link } from "wouter";
import { CARD_LINK, TAG } from "@/lib/styles";
import { formatDate } from "@/lib/date";

interface BlogCardProps {
  title: string;
  category: string;
  publishedAt?: string;
  href: string;
}

const ROW_CLASS = `${CARD_LINK} flex flex-col gap-2 p-5 md:flex-row md:items-center md:gap-6 md:px-6`;

export const BlogCard = ({
  title,
  category,
  publishedAt,
  href,
}: BlogCardProps) => {
  const content = (
    <>
      <div className="flex shrink-0 items-center gap-3 md:w-64">
        <time
          dateTime={publishedAt}
          className="font-dot text-base tracking-normal text-ink-soft"
        >
          {formatDate(publishedAt)}
        </time>
        <span className={TAG}>{category}</span>
      </div>
      <span className="flex-1 font-bold [word-break:auto-phrase]">{title}</span>
      <span
        aria-hidden="true"
        className="dot-bold hidden text-base text-brand md:block"
      >
        →
      </span>
    </>
  );

  return /^https?:\/\//.test(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={ROW_CLASS}>
      {content}
    </a>
  ) : (
    <Link href={href} className={ROW_CLASS}>
      {content}
    </Link>
  );
};
