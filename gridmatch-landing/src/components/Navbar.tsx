import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { type Language, SITE_CONFIG, TRANSLATIONS } from '../data/landingContent';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;
  const nextLanguage: Language = lang === 'id' ? 'en' : 'id';
  const languageButtonLabel =
    lang === 'id' ? 'Ganti bahasa ke English' : 'Switch language to Indonesian';

  return (
    <header className="sticky top-0 z-50 border-b border-[#D9DCCF] bg-[#F3F2E8]/95 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="relative mx-auto flex h-[60px] max-w-[1192px] items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <span className="w-9 h-9 rounded-xl bg-[#17231B] flex items-center justify-center p-1.5 shadow-sm">
            <img src="/logo.png" alt="GRIDMATCH Logo" className="w-full h-full object-contain" />
          </span>
          <span className="font-display font-bold tracking-tight text-lg text-[#17231B]">
            {SITE_CONFIG.brandName}
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-5 lg:flex">
          {t.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-xs font-semibold text-[#596258] transition-colors hover:text-[#17231B] xl:text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => onToggleLang(nextLanguage)}
            className="cursor-pointer rounded bg-[#DCE8C9] px-2 py-1 text-xs font-bold text-[#17231B] transition-colors hover:bg-[#C8EF78]"
            aria-label={languageButtonLabel}
          >
            {lang.toUpperCase()}
          </button>

          <a
            href={SITE_CONFIG.ctaLinks.earlyAccessId}
            className="tactile-btn inline-flex items-center rounded-lg bg-[#17231B] px-5 py-3 text-sm font-bold text-white hover:bg-[#2A3A2D]"
          >
            {t.cta}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-full border border-[#D9DCCF] bg-[#FFFEF8] text-[#17231B]"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden mt-3 max-w-[1192px] mx-auto rounded-2xl bg-[#FFFEF8] border border-[#D9DCCF] shadow-lg p-4 space-y-3">
          {t.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-[#596258] hover:text-[#17231B]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 flex items-center justify-between gap-3 border-t border-[#D9DCCF]">
            <button
              type="button"
              onClick={() => onToggleLang(nextLanguage)}
              className="cursor-pointer rounded-full border border-[#D9DCCF] bg-[#F3F2E8] px-3 py-1.5 text-xs font-bold text-[#17231B] transition-colors hover:bg-[#DCE8C9]"
              aria-label={languageButtonLabel}
            >
              {lang.toUpperCase()}
            </button>
            <a
              href={SITE_CONFIG.ctaLinks.earlyAccessId}
              onClick={() => setMobileOpen(false)}
              className="tactile-btn rounded-lg bg-[#17231B] px-5 py-2.5 text-sm font-bold text-white"
            >
              {t.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
