import { ACCESS_INFO } from "@/constants/access";

export default function AccessSection() {
  return (
    <>
      <div className="mb-16">
        <div className="text-xs font-bold tracking-[0.15em] uppercase text-[#0097FF] mb-3 font-['Space_Grotesk',sans-serif]">
          Access
        </div>
        <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.2] font-['Space_Grotesk',sans-serif] mb-4">
          アクセス・開催情報
        </h2>
        <div className="w-16 h-0.75 bg-[#FFE135] border border-[#1A1A1A]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold mb-6 font-['Space_Grotesk',sans-serif]">
            開催情報
          </h3>
          <div className="flex flex-col gap-6">
            <div className="border-2 border-[#1A1A1A] p-4">
              <div className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2 font-['Space_Grotesk',sans-serif]">
                会場
              </div>
              <div className="text-base font-bold font-['Noto_Sans_JP',sans-serif]">
                {ACCESS_INFO.venue}
              </div>
            </div>
            <div className="border-2 border-[#1A1A1A] p-4">
              <div className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2 font-['Space_Grotesk',sans-serif]">
                開催日程
              </div>
              <div className="text-base font-bold font-['Noto_Sans_JP',sans-serif] mb-2">
                {ACCESS_INFO.schedule}
              </div>
              <p className="text-sm text-[#6B7280] font-['Noto_Sans_JP',sans-serif]">
                {ACCESS_INFO.scheduleDetail}
              </p>
            </div>
            <div className="border-2 border-[#1A1A1A] p-4">
              <div className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2 font-['Space_Grotesk',sans-serif]">
                参加費
              </div>
              <div className="text-2xl font-bold text-[#0097FF] font-['Space_Grotesk',sans-serif]">
                {ACCESS_INFO.fee}
              </div>
            </div>
            <div className="border-2 border-[#1A1A1A] p-4">
              <div className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-2 font-['Space_Grotesk',sans-serif]">
                対象年齢
              </div>
              <div className="text-base font-bold font-['Noto_Sans_JP',sans-serif]">
                {ACCESS_INFO.targetAge}
              </div>
            </div>
          </div>
          <a
            href={ACCESS_INFO.connpassUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-8 py-4 px-8 bg-[#0097FF] text-white border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] font-bold text-base cursor-pointer transition-all duration-150 ease-out no-underline text-center font-['Noto_Sans_JP',sans-serif] hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0px_#1A1A1A]"
          >
            connpassで申し込む →
          </a>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-6 font-['Space_Grotesk',sans-serif]">
            地図
          </h3>
          <div className="border-[3px] border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] overflow-hidden h-100">
            <iframe
              src={ACCESS_INFO.mapUrl}
              width="100%"
              height="100%"
              className="border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
}
