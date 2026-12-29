import React from 'react';
import { type Language, SITE_CONFIG, TRANSLATIONS } from '../data/landingContent';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="bg-[#17231B] text-white">
      <div className="mx-auto w-full max-w-[1192px] min-w-0 px-6 py-12 lg:px-0 lg:py-16">
        <div className="grid min-w-0 grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5 lg:gap-10">
          {/* Cols 1-2: Brand & Tagline */}
          <div className="col-span-2 min-w-0 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="GRIDMATCH Logo"
                className="w-10 h-10 object-contain"
              />
              <span className="font-display font-bold text-xl tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="text-sm text-white/70 max-w-[280px] leading-relaxed">
              {t.tagline}
            </p>
          </div>

          {/* Col 3: Product */}
          <div className="min-w-0 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              {t.productTitle}
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              {t.productLinks.map((link) => (
                <li key={link}>
                  <a href="#fitur" className="hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Support */}
          <div className="min-w-0 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              {t.helpTitle}
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              {t.helpLinks.map((link) => (
                <li key={link}>
                  <a href="#early-access" className="hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact */}
          <div className="min-w-0 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              {t.contactTitle}
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li className="break-all">{SITE_CONFIG.ctaLinks.contactEmail}</li>
              <li>{SITE_CONFIG.ctaLinks.websiteDomain}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
          <span>{t.copyright}</span>
          <span>
            MVP v0.1, {lang === 'id' ? 'tablet Android, offline' : 'Android tablet, offline'}
          </span>
        </div>
      </div>
    </footer>
  );
};
