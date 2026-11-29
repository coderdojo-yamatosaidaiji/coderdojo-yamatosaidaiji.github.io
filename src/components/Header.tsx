import { useState } from "react";
import { NAV_ITEMS } from "@/constants/nav";
import { SITE_INFO } from "@/constants/site";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-100 bg-white border-b-2 border-[#1A1A1A] shadow-[0_2px_8px_rgba(0,0,0,0.1)]">
      <div className="w-full mx-auto px-[clamp(1rem,4vw,2rem)]">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <a
            href="/"
            className="flex items-center gap-2 no-underline text-[#1A1A1A] font-bold text-xl font-['Space_Grotesk',sans-serif]"
          >
            <div className="w-8 h-8 bg-[#0097FF] border-2 border-[#1A1A1A] flex items-center justify-center text-[#FFE135] font-bold text-xl shadow-[2px_2px_0px_#1A1A1A]">
              &lt;/&gt;
            </div>
            <span>{SITE_INFO.title}</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex">
            <ul className="flex gap-8 list-none">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="text-[#1A1A1A] font-medium text-[0.95rem] transition-colors duration-150 ease-out cursor-pointer hover:text-[#0097FF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA Button */}
          <a
            href="https://coderdojo.connpass.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-2 px-4 bg-[#0097FF] text-white border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] font-semibold text-sm cursor-pointer transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] no-underline font-['Noto_Sans_JP',sans-serif] hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#1A1A1A]"
          >
            参加申し込み →
          </a>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden bg-white border-2 border-[#1A1A1A] cursor-pointer p-2 shadow-[2px_2px_0px_#1A1A1A] transition-all duration-150 ease-out hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0px_#1A1A1A]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1A1A1A"
              strokeWidth="2"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="block pb-4 border-t-2 border-[#1A1A1A]">
            <ul className="list-none">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="block py-3 text-[#1A1A1A] font-medium border-b border-[#E5E7EB] cursor-pointer"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="mt-4">
                <a
                  href="https://coderdojo.connpass.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block py-3 px-4 bg-[#0097FF] text-white border-2 border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] font-semibold text-center no-underline"
                >
                  参加申し込み →
                </a>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
