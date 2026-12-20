import { cn } from "@/lib/utils";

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
    <div
      className={cn(
        "mb-12 flex w-fit flex-col md:mb-16",
        dark ? "text-white" : "text-ink"
      )}
    >
      <Tag className="self-end text-sm leading-[1.8] font-bold sm:text-base">
        {ja}
      </Tag>
      <span
        aria-hidden="true"
        className="dot-bold text-[48px] leading-none tracking-[0.0625em] sm:text-[64px] md:text-[80px] lg:text-[96px]"
      >
        {en}
      </span>
    </div>
  );
}
