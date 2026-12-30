import React, { useState } from 'react';
import { X } from 'lucide-react';
import { type Language, SITE_CONFIG, TRANSLATIONS } from '../data/landingContent';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].footer;
  const [openPanel, setOpenPanel] = useState<'docs' | 'bugs' | null>(null);
  const panel = openPanel ? t[openPanel] : null;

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
                <li key={link.href}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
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
                <li key={link.action}>
                  {link.action === 'trial' ? (
                    <a href={SITE_CONFIG.ctaLinks.earlyAccessId} className="hover:text-white transition-colors">
                      {link.label}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        if (link.action === 'docs' || link.action === 'bugs') {
                          setOpenPanel(link.action);
                        }
                      }}
                      className="cursor-pointer text-left hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  )}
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

      {panel && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#17231B]/80 p-4 backdrop-blur-xs"
          onClick={() => setOpenPanel(null)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setOpenPanel(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="footer-panel-title"
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#D9DCCF] bg-[#FFFEF8] text-[#17231B] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 rounded-t-2xl bg-[#17231B] px-5 py-4 text-white sm:px-7">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C8EF78]">
                  {panel.eyebrow}
                </p>
                <h2 id="footer-panel-title" className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                  {panel.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpenPanel(null)}
                className="rounded-lg p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                aria-label={lang === 'id' ? 'Tutup panel' : 'Close panel'}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="max-w-2xl text-sm leading-relaxed text-[#596258]">
                  {panel.summary}
                </p>
                <span className="shrink-0 rounded-full border border-[#D9DCCF] bg-[#F3F2E8] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-[#596258]">
                  {panel.dummyLabel}
                </span>
              </div>

              {openPanel === 'docs' ? (
                <>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {t.docs.facts.map((fact) => (
                      <div key={fact.label} className="rounded-xl border border-[#D9DCCF] bg-white p-4">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-[#789E42]">
                          {fact.label}
                        </p>
                        <p className="mt-1 text-sm font-semibold">{fact.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="rounded-xl bg-[#F3F2E8] p-5">
                      <h3 className="font-display text-base font-semibold">{t.docs.includedTitle}</h3>
                      <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed text-[#596258] marker:text-[#789E42]">
                        {t.docs.included.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                    <div className="rounded-xl bg-[#F3F2E8] p-5">
                      <h3 className="font-display text-base font-semibold">{t.docs.deferredTitle}</h3>
                      <ul className="mt-3 list-inside list-disc space-y-2 text-sm leading-relaxed text-[#596258] marker:text-[#B56A4D]">
                        {t.docs.deferred.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-3">
                  {t.bugs.items.map((item) => (
                    <article
                      key={item.id}
                      className="rounded-xl border border-[#D9DCCF] bg-white p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wide text-[#789E42]">
                            {item.id}
                          </p>
                          <h3 className="mt-1 font-display text-base font-semibold">{item.title}</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="rounded-full bg-[#F3F2E8] px-3 py-1 text-[11px] font-semibold text-[#596258]">
                            {item.priority}
                          </span>
                          <span className="rounded-full bg-[#F2DDD3] px-3 py-1 text-[11px] font-semibold text-[#8B4A32]">
                            {item.status}
                          </span>
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#596258]">{item.description}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
