import { Link } from "wouter";

interface CardProps {
  label?: string;
  subtitle?: string;
  title: string;
  href?: string;
}

const ARROW_BUTTON_CLASS =
  "flex items-center justify-center w-18 h-18 rounded-full bg-[#0097FF] text-white text-2xl no-underline shrink-0 transition-opacity duration-150 ease hover:opacity-[0.85]";

export const BlogCard = ({
  label = "MARKETING",
  subtitle = "顧客獲得に特化した",
  title = "マーケティング戦略",
  href,
}: CardProps) => {
  const isExternal = /^https?:\/\//.test(href ?? "");
  return (
    <div className="w-full border border-gray-950 rounded-[10px] pt-6.25 px-10 bg-white">
      {/* Top row: quote icon + label */}
      <div className="flex items-start mb-5">
        {/* Quote icon */}
        <svg
          width="36"
          height="30"
          viewBox="0 0 36 30"
          fill="none"
          className="shrink-0"
        >
          <path
            d="M0 30V18C0 8 6 2 18 0L19.5 2.8C14 4.2 11.2 6.8 11.2 10.8H18V30H0ZM20 30V18C20 8 26 2 38 0L39.5 2.8C34 4.2 31.2 6.8 31.2 10.8H38V30H20Z"
            className="fill-[#0097FF]"
          />
        </svg>

        {/* Label — centered in remaining space */}
        <div className="flex-1 text-center">
          <span className="text-[0.72rem] text-[#999999] tracking-[0.18em] font-['Space_Grotesk',sans-serif]">
            ( {label} )
          </span>
        </div>

        {/* Spacer to balance the quote icon */}
        <div className="w-9 shrink-0" />
      </div>

      {/* Subtitle */}
      <p className="text-base text-[#333333] font-['Noto_Sans_JP',sans-serif] mb-1">
        {subtitle}
      </p>

      {/* Title + Arrow button */}
      <div className="flex items-center justify-between gap-4 mb-7">
        <h2 className="text-[30px] font-bold text-[#1A1A1A] font-['Noto_Sans_JP',sans-serif] leading-[1.2] m-0">
          {title}
        </h2>

        {/* Arrow button */}
        {isExternal ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={ARROW_BUTTON_CLASS}
          >
            →
          </a>
        ) : (
          <Link href={href ?? "#"} className={ARROW_BUTTON_CLASS}>
            →
          </Link>
        )}
      </div>
    </div>
  );
};
