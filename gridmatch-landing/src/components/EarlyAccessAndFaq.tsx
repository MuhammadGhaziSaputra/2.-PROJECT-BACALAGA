import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, MessageSquareQuote, Send } from 'lucide-react';
import { type Language, SITE_CONFIG, TRANSLATIONS } from '../data/landingContent';

interface EarlyAccessAndFaqProps {
  lang: Language;
}

export const EarlyAccessAndFaq: React.FC<EarlyAccessAndFaqProps> = ({ lang }) => {
  const test = TRANSLATIONS[lang].testimonials;
  const ea = TRANSLATIONS[lang].earlyAccess;
  const faq = TRANSLATIONS[lang].faq;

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
      {SITE_CONFIG.sectionsEnabled.testimonials && (
        <section className="py-16 sm:py-20 bg-[#FFFEF8] border-y border-[#D9DCCF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#789E42] mb-2">
                  {test.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#17231B] tracking-tight">
                  {test.title}
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#F5EBCF] text-[#876422] border border-[#C69A42]/30 text-xs font-semibold">
                {test.dummyBadge}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {test.items.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl bg-[#F3F2E8] border border-[#D9DCCF] p-6 flex flex-col justify-between"
                >
                  <div>
                    <MessageSquareQuote className="w-6 h-6 text-[#789E42] mb-3" />
                    <p className="text-sm sm:text-base text-[#17231B] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#D9DCCF]">
                    <div className="text-sm font-bold text-[#17231B]">{item.name}</div>
                    <div className="text-xs text-[#596258]">{item.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {SITE_CONFIG.sectionsEnabled.earlyAccessPricing && (
        <section id="early-access" className="py-16 sm:py-24 bg-[#F3F2E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#17231B] text-white p-6 sm:p-10 lg:p-12 shadow-xl grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#BDEB77]">
                  {ea.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {ea.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {ea.subtitle}
                </p>

                <div className="rounded-2xl bg-[#FFFEF8]/5 border border-white/10 p-5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-2xl font-bold text-[#C69A42]">{ea.planPrice}</span>
                    <span className="text-xs text-slate-300">{ea.planPeriod}</span>
                  </div>
                  <div className="text-xs font-semibold text-white mt-1 mb-3">
                    {ea.planName}
                  </div>
                  <ul className="space-y-2">
                    {ea.planBullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-[#9DCB55] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl bg-[#FFFEF8] text-[#17231B] p-6 sm:p-7 shadow-lg">
                  <h3 className="text-lg font-bold mb-4">{ea.formTitle}</h3>

                  {submitted ? (
                    <div className="rounded-xl bg-[#DFE8D0] border border-[#718C4B]/30 p-5 text-center space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-[#718C4B] mx-auto" />
                      <p className="text-sm font-semibold text-[#17231B]">
                        {ea.successMessage}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName('');
                          setTeam('');
                          setContact('');
                        }}
                        className="mt-2 text-xs font-semibold text-[#789E42] hover:underline cursor-pointer"
                      >
                        Reset Form
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={ea.namePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-[#F3F2E8] border border-[#D9DCCF] text-sm focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                      />
                      <input
                        type="text"
                        value={team}
                        onChange={(e) => setTeam(e.target.value)}
                        placeholder={ea.teamPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-[#F3F2E8] border border-[#D9DCCF] text-sm focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                      />
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder={ea.emailPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-[#F3F2E8] border border-[#D9DCCF] text-sm focus:outline-none focus:ring-2 focus:ring-[#789E42]"
                      />
                      <button
                        type="submit"
                        className="tactile-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#789E42] hover:bg-[#526F32] text-white font-semibold text-sm border-b-[4px] border-[#1E40AF] cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>{ea.submitLabel}</span>
                      </button>
                    </form>
                  )}

                  <p className="mt-3 text-[11px] text-[#596258]">{ea.dummyNote}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {SITE_CONFIG.sectionsEnabled.faq && (
        <section id="faq" className="py-16 sm:py-20 bg-[#FFFEF8] border-t border-[#D9DCCF]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className="text-xs font-bold uppercase tracking-wider text-[#789E42] mb-2">
                {faq.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#17231B] tracking-tight">
                {faq.title}
              </h2>
            </div>

            <div className="space-y-3">
              {faq.items.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-[#F3F2E8] border border-[#D9DCCF] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-[#17231B]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#596258] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-[#596258] leading-relaxed">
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
    </>
  );
};
