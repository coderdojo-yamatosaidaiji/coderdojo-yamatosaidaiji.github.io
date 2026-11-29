import { HERO_IMAGE, SITE_INFO } from "@/constants/site";
import { SECTION_IDS } from "@/constants/sectionIds";

export default function HeroSection() {
  return (
    <section
      id={SECTION_IDS.hero}
      className="relative h-[70vh] min-h-150 flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-200 p-8">
        {/* Location Badge */}
        <div className="inline-block py-2 px-4 bg-[#FFE135] text-[#1A1A1A] font-bold text-sm border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] mb-8 font-['Space_Grotesk',sans-serif] uppercase tracking-wider">
          {SITE_INFO.location} — Since {SITE_INFO.founded}
        </div>

        {/* Main Heading */}
        <h1 className="text-[clamp(2.5rem,8vw,4.5rem)] font-bold leading-[1.1] mb-6 font-['Space_Grotesk',sans-serif] [text-shadow:2px_2px_4px_rgba(0,0,0,0.3)]">
          コードで、
          <br />
          世界を変えよう。
        </h1>

        {/* Subtitle */}
        <p className="text-lg leading-[1.8] mb-8 font-['Noto_Sans_JP',sans-serif] [text-shadow:1px_1px_2px_rgba(0,0,0,0.3)]">
          モノづくりが好きな子どもたちが集まる、
          <br />
          奈良・大和西大寺のコミュニティ
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="https://coderdojo.connpass.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-4 px-8 bg-[#FFE135] text-[#1A1A1A] border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] font-bold text-base cursor-pointer transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] no-underline font-['Noto_Sans_JP',sans-serif] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#1A1A1A]"
          >
            次回のイベントに参加する →
          </a>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#about")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-block py-4 px-8 bg-transparent text-white border-2 border-white shadow-[3px_3px_0px_rgba(0,0,0,0.3)] font-bold text-base cursor-pointer transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] no-underline font-['Noto_Sans_JP',sans-serif] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_rgba(0,0,0,0.3)] hover:bg-white/10"
          >
            詳しく見る
          </a>
        </div>
      </div>
    </section>
  );
}
