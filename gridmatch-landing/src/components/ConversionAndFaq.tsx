import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Send, X } from 'lucide-react';
import { type Language, SITE_CONFIG, TRANSLATIONS } from '../data/landingContent';

interface ConversionAndFaqProps {
  lang: Language;
}

export const ConversionAndFaq: React.FC<ConversionAndFaqProps> = ({ lang }) => {
  const b = TRANSLATIONS[lang].banner;
  const faq = TRANSLATIONS[lang].faq;

  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [team, setTeam] = useState('');
  const [contact, setContact] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {SITE_CONFIG.sectionsEnabled.conversionBanner && (
        <section id="early-access" className="bg-[#F3F2E8] px-4 pb-16 sm:px-6 sm:pb-20 lg:pb-[100px]">
          <div className="mx-auto w-full max-w-[1192px] min-w-0 rounded-2xl bg-[#17231B] p-5 text-white shadow-xl sm:p-10 lg:p-14">
            <div className="grid min-w-0 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Dark Card */}
              <div className="min-w-0 order-2 lg:col-span-6 lg:order-1">
                <div className="min-w-0 rounded-2xl bg-[#243328] border border-white/10 p-5 space-y-6 sm:p-8">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-white">
                      {b.cardTitle}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {b.cardDesc}
                    </p>
                  </div>

                  <div className="grid min-w-0 grid-cols-2 gap-4 pt-2 border-t border-white/10 sm:gap-6">
                    {b.cardKpis.map((kpi) => (
                      <div key={kpi.value}>
                        <div className="tnum font-display text-3xl sm:text-4xl font-normal text-[#DCE8C9]">
                          {kpi.value}
                        </div>
                        <div className="mt-1 break-words text-xs text-slate-400">{kpi.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right CTA Copy */}
              <div className="min-w-0 order-1 space-y-5 lg:col-span-6 lg:order-2">
                <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[50px] font-semibold leading-[1.12] text-white">
                  {b.title}
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-md">
                  {b.subtitle}
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="tactile-btn rounded-lg bg-[#C8EF78] px-7 py-3.5 text-sm font-bold text-[#17231B] hover:bg-[#BDEB77] cursor-pointer"
                  >
                    {b.cta}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {SITE_CONFIG.sectionsEnabled.faq && (
        <section className="bg-[#E9EBDD] py-16 lg:py-[100px]">
          <div id="faq" className="mx-auto w-full max-w-[820px] min-w-0 scroll-mt-12 px-6 lg:px-0">
            <div className="text-center mb-12 space-y-3">
              <h2 className="font-display text-[32px] sm:text-[42px] font-semibold text-[#17231B]">
                {faq.title}
              </h2>
              <p className="text-sm sm:text-base text-[#596258]">{faq.subtitle}</p>
            </div>

            <div className="border-t border-[#D9DCCF]">
              {faq.items.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="border-b border-[#D9DCCF]">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="min-w-0 font-semibold text-[#17231B] text-base sm:text-lg">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#596258] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 text-sm sm:text-base text-[#596258] leading-[1.7]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Early Access Modal (Dummy Simulation) */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#17231B]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md min-w-0 rounded-2xl bg-[#FFFEF8] p-5 text-[#17231B] shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-[#596258] hover:bg-[#F3F2E8] cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-display text-xl font-semibold pr-8 mb-5">{b.formTitle}</h3>

            {submitted ? (
              <div className="rounded-2xl bg-[#DFE8D0] p-5 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-[#718C4B] mx-auto" />
                <p className="text-sm font-semibold text-[#17231B]">{b.successMessage}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setTeam('');
                    setContact('');
                    setModalOpen(false);
                  }}
                  className="text-xs font-semibold text-[#789E42] hover:underline cursor-pointer"
                >
                  Tutup
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={b.namePlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F2E8] border border-[#D9DCCF] text-sm focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                />
                <input
                  type="text"
                  value={team}
                  onChange={(e) => setTeam(e.target.value)}
                  placeholder={b.teamPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F2E8] border border-[#D9DCCF] text-sm focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                />
                <input
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={b.contactPlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-[#F3F2E8] border border-[#D9DCCF] text-sm focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                />
                <button
                  type="submit"
                  className="tactile-btn w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#789E42] hover:bg-[#526F32] text-white font-semibold text-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{b.submitLabel}</span>
                </button>
              </form>
            )}

            <p className="mt-4 text-[11px] text-[#596258]">{b.dummyNote}</p>
          </div>
        </div>
      )}
    </>
  );
};
