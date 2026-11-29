import { ABOUT_IMAGE, EXTERNAL_LINKS } from "@/constants/site";
import { DOJO_DATA } from "@/constants/dojo";

export default function AboutSection() {
  return (
    <>
      {/* Section Header */}
      <div className="mb-16">
        <div className="text-xs font-bold tracking-[0.15em] uppercase text-[#0097FF] mb-3 font-['Space_Grotesk',sans-serif]">
          About CoderDojo
        </div>
        <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.2] font-['Space_Grotesk',sans-serif] mb-4">
          CoderDojoとは
        </h2>
        <div className="w-16 h-0.75 bg-[#FFE135] border border-[#1A1A1A]" />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
        {/* Text */}
        <div>
          <p className="text-lg leading-[1.8] mb-6 font-['Noto_Sans_JP',sans-serif]">
            CoderDojoとは、プログラミングやweb製作、電子工作などを通じて、
            <strong className="text-[#0097FF]">
              子どもと大人が一緒に活動する非営利のコミュニティ
            </strong>
            です。
          </p>
          <p className="text-lg leading-[1.8] mb-6 font-['Noto_Sans_JP',sans-serif]">
            2011年にアイルランドで始まり、世界では100の国と地域で1,900以上のDojoが開催されており、日本全国では200以上が開催されています。
          </p>
          <p className="text-lg leading-[1.8] mb-8 font-['Noto_Sans_JP',sans-serif]">
            このグループは、奈良県内の各地域で活動しているCoderDojoの開催案内と申し込みを受け付けるグループです。
          </p>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <a
              href={EXTERNAL_LINKS.coderDojoJapan}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-3 px-4 bg-white border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] font-semibold text-[0.95rem] no-underline text-[#1A1A1A] font-['Noto_Sans_JP',sans-serif] transition-all duration-150 ease-out cursor-pointer hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0px_#1A1A1A]"
            >
              CoderDojo Japan公式サイト →
            </a>
          </div>
        </div>

        {/* Image */}
        <div>
          <div className="border-[3px] border-[#1A1A1A] shadow-[4px_4px_0px_#1A1A1A] overflow-hidden mb-4">
            <img
              src={ABOUT_IMAGE}
              alt="CoderDojoの活動風景"
              className="w-full h-auto block"
            />
          </div>
          <div className="inline-block py-2 px-4 bg-[#0097FF] text-white text-sm font-bold border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] font-['Space_Grotesk',sans-serif] uppercase tracking-wider">
            Scratch / Python / HTML
          </div>
        </div>
      </div>

      {/* Dojo Table */}
      <div>
        <h3 className="text-3xl font-bold mb-6 font-['Space_Grotesk',sans-serif]">
          奈良県内のCoderDojo
        </h3>

        {/* Dojo Cards */}
        <div className="flex flex-col gap-4">
          {DOJO_DATA.map((dojo) => (
            <div
              key={dojo.id}
              className={`border-2 border-[#1A1A1A] shadow-[3px_3px_0px_#1A1A1A] p-4 ${
                dojo.highlight ? "bg-[#0097FF10]" : "bg-white"
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span
                  className={`font-['Noto_Sans_JP',sans-serif] ${
                    dojo.highlight
                      ? "font-bold text-[#0097FF]"
                      : "font-semibold text-[#1A1A1A]"
                  }`}
                >
                  {dojo.name}
                </span>
                {dojo.highlight && (
                  <span className="py-1 px-2 bg-[#FFE135] text-[#1A1A1A] text-xs font-bold border border-[#1A1A1A]">
                    ここ！
                  </span>
                )}
              </div>
              <div className="text-sm text-[#6B7280] font-['Noto_Sans_JP',sans-serif] leading-[1.6]">
                <div>設立: {dojo.founded}</div>
                <div>
                  活動日:{" "}
                  <span className={!dojo.active ? "line-through" : ""}>
                    {dojo.schedule}
                  </span>
                </div>
                <div>場所: {dojo.venue}</div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-sm text-[#6B7280] font-['Noto_Sans_JP',sans-serif]">
          ※ CoderDojoは上記以外にもさまざまな地域で開催されています。
          <a
            href={EXTERNAL_LINKS.coderDojoMap}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0097FF] underline ml-1"
          >
            日本国内のDojo一覧はこちら
          </a>
        </p>
      </div>
    </>
  );
}
