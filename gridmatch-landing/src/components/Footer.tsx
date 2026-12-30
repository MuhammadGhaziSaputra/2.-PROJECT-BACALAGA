import React, { useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { type Language, SITE_CONFIG, TRANSLATIONS } from '../data/landingContent';

interface FooterProps {
  lang: Language;
}

interface LocalBugReport {
  id: string;
  name: string;
  title: string;
  category: string;
  priority: string;
  description: string;
  steps: string;
  contact: string;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].footer;
  const [openPanel, setOpenPanel] = useState<'docs' | 'bugs' | null>(null);
  const [localReports, setLocalReports] = useState<LocalBugReport[]>([]);
  const [reportForm, setReportForm] = useState({
    name: '',
    title: '',
    category: TRANSLATIONS[lang].footer.bugs.categories[0],
    priority: TRANSLATIONS[lang].footer.bugs.priorities[1],
    description: '',
    steps: '',
    contact: '',
  });
  const panel = openPanel ? t[openPanel] : null;

  const handleBugReportSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const report: LocalBugReport = {
      ...reportForm,
      id: `LOCAL-${String(localReports.length + 1).padStart(3, '0')}`,
    };
    setLocalReports((reports) => [report, ...reports]);
    setReportForm({
      name: '',
      title: '',
      category: t.bugs.categories[0],
      priority: t.bugs.priorities[1],
      description: '',
      steps: '',
      contact: '',
    });
  };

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
                <div className="space-y-6">
                  <form
                    onSubmit={handleBugReportSubmit}
                    className="space-y-4 rounded-2xl border border-[#D9DCCF] bg-white p-4 sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold">{t.bugs.formTitle}</h3>
                      <span className="rounded-full bg-[#F3F2E8] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#596258]">
                        {t.bugs.formNote}
                      </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="space-y-1.5 text-xs font-semibold text-[#596258]">
                        {t.bugs.nameLabel}
                        <input
                          value={reportForm.name}
                          onChange={(event) => setReportForm({ ...reportForm, name: event.target.value })}
                          placeholder={t.bugs.namePlaceholder}
                          className="w-full rounded-lg border border-[#D9DCCF] bg-[#FFFEF8] px-3 py-2.5 text-sm font-normal text-[#17231B] placeholder:text-[#8A9188] focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                        />
                      </label>
                      <label className="space-y-1.5 text-xs font-semibold text-[#596258]">
                        {t.bugs.issueTitleLabel} *
                        <input
                          required
                          value={reportForm.title}
                          onChange={(event) => setReportForm({ ...reportForm, title: event.target.value })}
                          placeholder={t.bugs.issueTitlePlaceholder}
                          className="w-full rounded-lg border border-[#D9DCCF] bg-[#FFFEF8] px-3 py-2.5 text-sm font-normal text-[#17231B] placeholder:text-[#8A9188] focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                        />
                      </label>
                      <label className="space-y-1.5 text-xs font-semibold text-[#596258]">
                        {t.bugs.categoryLabel}
                        <select
                          value={reportForm.category}
                          onChange={(event) => setReportForm({ ...reportForm, category: event.target.value })}
                          className="w-full rounded-lg border border-[#D9DCCF] bg-[#FFFEF8] px-3 py-2.5 text-sm font-normal text-[#17231B] focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                        >
                          {t.bugs.categories.map((category) => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                      </label>
                      <label className="space-y-1.5 text-xs font-semibold text-[#596258]">
                        {t.bugs.priorityLabel}
                        <select
                          value={reportForm.priority}
                          onChange={(event) => setReportForm({ ...reportForm, priority: event.target.value })}
                          className="w-full rounded-lg border border-[#D9DCCF] bg-[#FFFEF8] px-3 py-2.5 text-sm font-normal text-[#17231B] focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                        >
                          {t.bugs.priorities.map((priority) => (
                            <option key={priority} value={priority}>{priority}</option>
                          ))}
                        </select>
                      </label>
                    </div>

                    <label className="block space-y-1.5 text-xs font-semibold text-[#596258]">
                      {t.bugs.descriptionLabel} *
                      <textarea
                        required
                        rows={3}
                        value={reportForm.description}
                        onChange={(event) => setReportForm({ ...reportForm, description: event.target.value })}
                        placeholder={t.bugs.descriptionPlaceholder}
                        className="w-full resize-y rounded-lg border border-[#D9DCCF] bg-[#FFFEF8] px-3 py-2.5 text-sm font-normal text-[#17231B] placeholder:text-[#8A9188] focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                      />
                    </label>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="space-y-1.5 text-xs font-semibold text-[#596258]">
                        {t.bugs.stepsLabel}
                        <textarea
                          rows={2}
                          value={reportForm.steps}
                          onChange={(event) => setReportForm({ ...reportForm, steps: event.target.value })}
                          placeholder={t.bugs.stepsPlaceholder}
                          className="w-full resize-y rounded-lg border border-[#D9DCCF] bg-[#FFFEF8] px-3 py-2.5 text-sm font-normal text-[#17231B] placeholder:text-[#8A9188] focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                        />
                      </label>
                      <label className="space-y-1.5 text-xs font-semibold text-[#596258]">
                        {t.bugs.contactLabel}
                        <input
                          value={reportForm.contact}
                          onChange={(event) => setReportForm({ ...reportForm, contact: event.target.value })}
                          placeholder={t.bugs.contactPlaceholder}
                          className="w-full rounded-lg border border-[#D9DCCF] bg-[#FFFEF8] px-3 py-2.5 text-sm font-normal text-[#17231B] placeholder:text-[#8A9188] focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                        />
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="tactile-btn inline-flex items-center justify-center gap-2 rounded-lg bg-[#17231B] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#2A3A2D]"
                    >
                      <Send className="h-4 w-4" />
                      {t.bugs.submitLabel}
                    </button>
                  </form>

                  {localReports.length > 0 && (
                    <div role="status" className="space-y-3">
                      <div className="flex items-start gap-3 rounded-xl border border-[#BBD39A] bg-[#EAF1DF] p-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#526F32]" />
                        <div>
                          <p className="text-sm font-semibold text-[#17231B]">{t.bugs.successTitle}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#596258]">{t.bugs.successMessage}</p>
                        </div>
                      </div>
                      {localReports.map((report) => (
                        <article key={report.id} className="rounded-xl border border-[#BBD39A] bg-[#F7FAF2] p-4">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-wide text-[#789E42]">{report.id}</p>
                              <h4 className="mt-1 font-display text-sm font-semibold">{report.title}</h4>
                            </div>
                            <span className="rounded-full bg-[#EAF1DF] px-3 py-1 text-[10px] font-semibold text-[#526F32]">
                              {t.bugs.localStatus}
                            </span>
                          </div>
                          <p className="mt-2 text-xs text-[#596258]">
                            {report.category} · {report.priority}{report.name ? ` · ${report.name}` : ''}
                          </p>
                          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[#596258]">{report.description}</p>
                          {report.steps && <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-[#596258]">{report.steps}</p>}
                          {report.contact && <p className="mt-2 break-all text-xs text-[#596258]">{report.contact}</p>}
                        </article>
                      ))}
                    </div>
                  )}

                  <div className="space-y-3">
                    <h3 className="font-display text-base font-semibold">{t.bugs.examplesTitle}</h3>
                    {t.bugs.items.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-xl border border-[#D9DCCF] bg-[#F8F8F2] p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wide text-[#789E42]">
                              {item.id}
                            </p>
                            <h4 className="mt-1 font-display text-base font-semibold">{item.title}</h4>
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
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
