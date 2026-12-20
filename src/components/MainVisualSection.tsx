import type { CSSProperties } from "react";
import { SITE_INFO } from "@/constants/site";
import { SECTION_IDS } from "@/constants/sectionIds";
import PixelBackground from "@/components/PixelBackground";

const HEADING_CHARS: {
  char: string;
  size: number;
  rotate?: number;
  sparkle?: boolean;
}[] = [
  { char: "今", size: 1.3 },
  { char: "日", size: 1.3 },
  { char: "は", size: 0.55 },
  { char: "、", size: 0.55 },
  { char: "な", size: 0.9 },
  { char: "に", size: 0.9 },
  { char: "つ", size: 1.6 },
  { char: "く", size: 1.6 },
  { char: "る", size: 1.6 },
  { char: "？", size: 2.2, rotate: 12, sparkle: true },
];

const LABEL_CHARS = [..."CODERDOJO YAMATO_SAIDAIJI"];

export default function MainVisualSection() {
  return (
    <section
      id={SECTION_IDS.mainVisual}
      className="mv relative flex min-h-[calc(100svh-4.125rem)] flex-col items-center justify-center overflow-hidden px-4 pt-16 pb-32 sm:px-8"
    >
      <PixelBackground />

      <div
        data-pixel-avoid
        className="mv-drift relative w-fit [--mv-base:calc((100vw_-_2rem)/14.5)] sm:[--mv-base:min(calc((100vw_-_4rem)/14.5),96px)]"
      >
        {/* 見出しは下揃えで「今日」の上が空くので負の余白で寄せる。md 未満はラベルが「つ」、390px 未満は「？」の上まで届くので浅くする */}
        <p className="mb-[calc(var(--mv-base)*-0.5)] flex w-fit items-center gap-[0.5em] text-base leading-[1.5] whitespace-nowrap dot-bold tracking-[0.0625em] max-[389px]:mb-2 md:mb-[calc(var(--mv-base)*-0.8)]">
          <span aria-hidden="true" className="text-brand">
            &gt;
          </span>
          <span className="sr-only">{SITE_INFO.title}</span>
          <span aria-hidden="true">
            {LABEL_CHARS.map((char, i) => (
              <span
                key={i}
                className="mv-type"
                style={{ "--char-index": i } as CSSProperties}
              >
                {char}
              </span>
            ))}
          </span>
          <span
            aria-hidden="true"
            className="mv-cursor inline-block h-[1.125em] w-[0.5em] bg-current"
            style={{ "--char-index": LABEL_CHARS.length } as CSSProperties}
          />
        </p>

        <h1
          aria-label="今日は、なにつくる？"
          className="flex items-end gap-[0.06em] leading-none whitespace-nowrap text-brand text-[length:var(--mv-base)]"
        >
          {HEADING_CHARS.map(({ char, size, rotate = 0, sparkle }, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`mv-char dot-bold relative inline-block ${sparkle ? "mr-[0.3em]" : ""}`}
              style={
                {
                  fontSize: `max(${size}em, 14px)`,
                  transform: `rotate(${rotate}deg)`,
                  "--char-index": i,
                } as CSSProperties
              }
            >
              {char}
              {sparkle && (
                <>
                  <span className="absolute top-[0.02em] right-[-0.18em] size-[0.125em] bg-current" />
                  <span className="absolute top-[0.2em] right-[-0.3em] size-[0.0625em] bg-current" />
                </>
              )}
            </span>
          ))}
        </h1>

        <p className="mv-fade mt-6 text-base [--mv-delay:1100ms] leading-[2] font-bold [word-break:auto-phrase] sm:mt-8 sm:ml-auto sm:w-fit sm:text-lg md:text-xl">
          モノづくりが好きな子どもたちが集まる
          <br className="hidden sm:inline" />
          奈良県大和西大寺のコミュニティ
        </p>
      </div>

      <a
        data-pixel-avoid
        href={`#${SECTION_IDS.about}`}
        className="mv-fade absolute bottom-8 left-1/2 [--mv-delay:1500ms] flex -translate-x-1/2 flex-col items-center font-dot text-base leading-[1.5] tracking-normal text-ink no-underline"
      >
        SCROLL
        <span aria-hidden="true" className="motion-safe:animate-pixel-hop">
          ▼
        </span>
      </a>
    </section>
  );
}
