import { useState } from "react";
import { useLocation } from "wouter";
import { NAV_ITEMS } from "@/constants/nav";
import { SITE_INFO, EXTERNAL_LINKS } from "@/constants/site";

// 高さ 4.125rem（h-16 + 下線2px）は MainVisualSection でも使用

const CTA_CLASS =
  "items-center justify-center border-2 border-ink bg-brand px-4 py-1.5 text-sm font-bold text-white no-underline shadow-hard-sm transition-[translate,box-shadow] duration-150 ease-out hover:-translate-x-px hover:-translate-y-px hover:shadow-hard-md";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [, navigate] = useLocation();

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate(`/${href}`);
  };

  return (
    <header className="sticky top-0 z-100 border-b-2 border-ink bg-white">
      <div className="mx-auto w-full px-[clamp(1rem,4vw,2rem)]">
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href="/"
            className="flex items-center gap-2 text-lg font-bold text-ink no-underline"
          >
            <span className="flex size-8 items-center justify-center border-2 border-ink bg-brand font-dot text-base tracking-normal text-white shadow-hard-sm">
              &lt;/&gt;
            </span>
            <span className="whitespace-nowrap">{SITE_INFO.title}</span>
          </a>

          <nav className="hidden lg:flex">
            <ul className="flex gap-7">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="text-sm font-bold text-ink transition-colors duration-150 hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={EXTERNAL_LINKS.connpass}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex ${CTA_CLASS}`}
            >
              参加申し込み →
            </a>

            <button
              type="button"
              aria-label="メニュー"
              aria-expanded={isMenuOpen}
              className="border-2 border-ink bg-white p-1.5 shadow-hard-sm transition-[translate,box-shadow] duration-150 ease-out hover:-translate-x-px hover:-translate-y-px hover:shadow-hard-md lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="absolute inset-x-0 top-full max-h-[calc(100svh-4rem)] overflow-y-auto border-y-2 border-ink bg-white px-[clamp(1rem,4vw,2rem)] pb-4 lg:hidden">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="block border-b border-ink/15 py-3 font-bold text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <a
                href={EXTERNAL_LINKS.connpass}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex w-full py-3 text-base ${CTA_CLASS}`}
              >
                参加申し込み →
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
