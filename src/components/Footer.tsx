import { SITE_INFO, EXTERNAL_LINKS } from "@/constants/site";
import { DOJO_DATA } from "@/constants/dojo";

const NARA_DOJOS = DOJO_DATA.filter((dojo) => !dojo.highlight);

const LINKS = [
  { href: EXTERNAL_LINKS.coderDojo, label: "CoderDojo公式サイト" },
  { href: EXTERNAL_LINKS.coderDojoJapan, label: "CoderDojo Japan" },
  { href: EXTERNAL_LINKS.coderDojoMap, label: "全国のDojo" },
  { href: EXTERNAL_LINKS.connpass, label: "connpass" },
];

const COLUMN_HEADING = "mb-4 text-sm font-bold text-brand";

export default function Footer() {
  return (
    <footer className="bg-ink pt-20 pb-8 text-white">
      <div className="mx-auto max-w-300 px-[clamp(1rem,4vw,2rem)]">
        <div className="mb-12 grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-12">
          <div>
            <p className="mb-4 flex items-center gap-2 text-lg font-bold">
              <span className="flex size-8 items-center justify-center border-2 border-white bg-brand font-dot text-base tracking-normal text-white">
                &lt;/&gt;
              </span>
              {SITE_INFO.title}
            </p>
            <p className="text-sm leading-[1.8] text-white/70">
              {SITE_INFO.description}
            </p>
          </div>

          <div>
            <h2 className={COLUMN_HEADING}>リンク</h2>
            <ul className="flex flex-col gap-3">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/80 no-underline transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={COLUMN_HEADING}>奈良県内のCoderDojo</h2>
            <ul className="flex flex-col gap-3">
              {NARA_DOJOS.map((dojo) => (
                <li key={dojo.id} className="text-sm text-white/80">
                  {dojo.name}
                  {!dojo.active && (
                    <span className="ml-2 text-xs text-white/50">休止中</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={COLUMN_HEADING}>お問い合わせ</h2>
            <p className="text-sm text-white/80 wrap-anywhere">
              Email: {SITE_INFO.email}
            </p>
            <p className="mt-4 text-xs leading-[1.8] text-white/60">
              connpassのイベントページからもお問い合わせいただけます。
            </p>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-xs text-white/60">
            © 2026 CoderDojo 大和西大寺. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
