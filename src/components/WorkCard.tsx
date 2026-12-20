import type { Work } from "@/constants/works";
import { CARD, TAG } from "@/lib/styles";
import { formatDate } from "@/lib/date";
import Reveal from "@/components/Reveal";

interface WorkCardProps {
  work: Work;
  onDark?: boolean;
}

export default function WorkCard({ work, onDark = false }: WorkCardProps) {
  return (
    // cn だと shadow-hard と shadow-brand の片方が消えるので文字列で連結
    <Reveal
      as="article"
      className={`${CARD} overflow-hidden ${onDark ? "shadow-brand" : ""}`}
    >
      <div className="aspect-4/3 w-full overflow-hidden border-b-2 border-ink bg-paper">
        <img
          src={work.thumbnail}
          alt={work.title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="p-6">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className={TAG}>{work.tool}</span>
          <time
            dateTime={work.publishedAt}
            className="font-dot text-base tracking-normal text-ink-soft"
          >
            {formatDate(work.publishedAt)}
          </time>
        </div>
        <h3 className="mb-1 text-lg font-bold [word-break:auto-phrase]">{work.title}</h3>
        <p className="mb-3 text-sm text-ink-soft">
          {work.author}
          {work.age && `（${work.age}歳）`}
        </p>
        <p className="text-sm leading-[1.8] text-ink-soft [word-break:auto-phrase]">
          {work.description}
        </p>
      </div>
    </Reveal>
  );
}
