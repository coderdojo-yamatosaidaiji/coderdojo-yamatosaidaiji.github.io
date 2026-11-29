import { WORKS } from "@/constants/works";

export default function WorksSection() {
  return (
    <>
      <div className="mb-16">
        <div className="text-xs font-bold tracking-[0.15em] uppercase text-[#0097FF] mb-3 font-['Space_Grotesk',sans-serif]">
          Portfolio
        </div>
        <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.2] font-['Space_Grotesk',sans-serif] mb-4">
          生徒さんの作品紹介
        </h2>
        <div className="w-16 h-0.75 bg-[#FFE135] border border-[#1A1A1A]" />
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-8">
        {WORKS.map((work) => (
          <div
            key={work.id}
            className="border-[3px] border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] overflow-hidden transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] cursor-pointer hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#1A1A1A]"
          >
            <div className="w-full h-50 overflow-hidden bg-[#f0f0f0]">
              <img
                src={work.thumbnail}
                alt={work.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="inline-block py-1 px-3 text-xs font-bold border border-[#1A1A1A] bg-[#FFE135] text-[#1A1A1A] uppercase tracking-wider mb-3 font-['Space_Grotesk',sans-serif]">
                {work.tool}
              </div>
              <h3 className="text-lg font-bold mb-2 font-['Noto_Sans_JP',sans-serif] text-[#1A1A1A]">
                {work.title}
              </h3>
              <p className="text-sm text-[#6B7280] mb-3 font-['Noto_Sans_JP',sans-serif]">
                作成者: <strong>{work.author}</strong>
                {work.age && ` (${work.age}歳)`}
              </p>
              <p className="text-sm leading-[1.6] text-[#6B7280] mb-4 font-['Noto_Sans_JP',sans-serif]">
                {work.description}
              </p>
              <div className="text-xs text-[#999999] font-['Noto_Sans_JP',sans-serif]">
                {new Date(work.publishedAt).toLocaleDateString("ja-JP")}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-base text-[#6B7280] mb-4 font-['Noto_Sans_JP',sans-serif]">
          あなたの作品もここに掲載できます！
        </p>
        <a
          href="https://coderdojo.connpass.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block py-4 px-8 bg-[#0097FF] text-white border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] font-bold text-base cursor-pointer transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] no-underline font-['Noto_Sans_JP',sans-serif] hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0px_#1A1A1A]"
        >
          今すぐ参加する →
        </a>
      </div>
    </>
  );
}
