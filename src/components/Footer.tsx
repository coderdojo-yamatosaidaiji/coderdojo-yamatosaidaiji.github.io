import { SITE_INFO, EXTERNAL_LINKS } from "@/constants/site";

export default function Footer() {
  return (
    <footer className="text-white pb-8">
      <div className="w-full mx-auto px-[clamp(1rem,4vw,2rem)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-12 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4 font-['Space_Grotesk',sans-serif]">
              CoderDojo 大和西大寺
            </h3>
            <p className="text-sm leading-[1.7] text-white/70 font-['Noto_Sans_JP',sans-serif]">
              {SITE_INFO.description}
            </p>
          </div>

          <div>
            <h4 className="text-base font-bold mb-4 font-['Space_Grotesk',sans-serif] text-[#FFE135]">
              リンク
            </h4>
            <ul className="list-none flex flex-col gap-3">
              <li>
                <a
                  href={EXTERNAL_LINKS.coderDojo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 no-underline text-sm font-['Noto_Sans_JP',sans-serif]"
                >
                  CoderDojo公式サイト
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.coderDojoJapan}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 no-underline text-sm font-['Noto_Sans_JP',sans-serif]"
                >
                  CoderDojo Japan
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.coderDojoMap}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 no-underline text-sm font-['Noto_Sans_JP',sans-serif]"
                >
                  全国のDojo
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.connpass}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 no-underline text-sm font-['Noto_Sans_JP',sans-serif]"
                >
                  connpass
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold mb-4 font-['Space_Grotesk',sans-serif] text-[#FFE135]">
              お問い合わせ
            </h4>
            <p className="text-sm text-white/80 font-['Noto_Sans_JP',sans-serif]">
              Email: {SITE_INFO.email}
            </p>
            <p className="text-xs text-white/60 mt-4 font-['Noto_Sans_JP',sans-serif]">
              connpassのイベントページからもお問い合わせいただけます。
            </p>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-xs text-white/60 font-['Noto_Sans_JP',sans-serif]">
            © 2026 CoderDojo 大和西大寺. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
