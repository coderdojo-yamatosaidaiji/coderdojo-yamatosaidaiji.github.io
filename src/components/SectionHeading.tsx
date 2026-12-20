import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import Reveal from "@/components/Reveal";

interface SectionHeadingProps {
  en: string;
  ja: string;
  as?: "h1" | "h2";
  dark?: boolean;
}

export default function SectionHeading({
  en,
  ja,
  as: Tag = "h2",
  dark = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      move={false}
      className={cn(
        "mb-12 flex w-fit flex-col md:mb-16",
        dark ? "text-white" : "text-ink"
      )}
    >
      <Tag className="reveal-wipe self-end text-sm leading-[1.8] font-bold sm:text-base">
        {ja}
      </Tag>
      <span
        aria-hidden="true"
        className="dot-bold text-[48px] leading-none tracking-[0.0625em] sm:text-[64px] md:text-[80px] lg:text-[96px]"
      >
        {[...en].map((char, i) => (
          <span
            key={i}
            className="reveal-char"
            style={{ "--char-index": i } as CSSProperties}
          >
            {char}
          </span>
        ))}
      </span>
    </Reveal>
  );
}
