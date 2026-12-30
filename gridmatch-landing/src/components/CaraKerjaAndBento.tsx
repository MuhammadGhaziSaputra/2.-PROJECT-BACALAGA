import React from 'react';
import { ArrowUpRight, HardDrive, ShieldCheck, Zap } from 'lucide-react';
import { type Language, SITE_CONFIG, TRANSLATIONS } from '../data/landingContent';

interface CaraKerjaAndBentoProps {
  lang: Language;
}

const KEUNGGULAN_ICONS = [ShieldCheck, HardDrive, Zap];

export const CaraKerjaAndBento: React.FC<CaraKerjaAndBentoProps> = ({ lang }) => {
  const ck = TRANSLATIONS[lang].caraKerja;
  const bento = TRANSLATIONS[lang].bento;
  const keu = TRANSLATIONS[lang].keunggulan;

  return (
    <div className="relative bg-[#F3F2E8] overflow-hidden">
      {/* Subtle Ambient Orbs */}
      <div className="pointer-events-none absolute top-[180px] -left-24 w-[420px] h-[420px] rounded-full bg-[#789E42]/5 blur-[90px]" />
      <div className="pointer-events-none absolute top-[720px] -right-24 w-[460px] h-[460px] rounded-full bg-[#789E42]/5 blur-[100px]" />

      {/* Section 1: Cara Kerja (3 Frosted Glass Cards) */}
      {SITE_CONFIG.sectionsEnabled.caraKerja && (
        <section className="relative z-10 mx-auto w-full max-w-[1192px] min-w-0 px-6 py-16 sm:py-20 lg:px-0 lg:py-[110px]">
          <div id="cara-kerja" className="text-center max-w-2xl mx-auto mb-14 space-y-5">
            <span className="inline-block px-4 py-2 rounded-full border border-[#D9DCCF] bg-[#FFFEF8]/70 backdrop-blur-md text-xs font-medium text-[#596258]">
              {ck.eyebrow}
            </span>
            <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.15] text-[#17231B]">
              {ck.titleLead}
              <span className="brand-underline">{ck.titleHighlight}</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {ck.steps.map((step, idx) => (
              <div
                key={step.title}
                className="glass-card min-w-0 rounded-2xl p-4 flex flex-col justify-between min-h-[380px] sm:p-5"
              >
                {/* Clean Mini UI Illustration */}
                <div className="h-[200px] rounded-[20px] bg-[#17231B] p-4 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>STEP 0{idx + 1}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#FFFEF8]/10 text-white">
                      Offline
                    </span>
                  </div>
                  {idx === 0 && (
                    <div className="space-y-2">
                      <div className="px-3 py-2 rounded-lg bg-[#FFFEF8]/10 text-xs">
                        Home vs Opponent, 1st Half
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2.5 py-1 rounded-md bg-[#789E42] text-[11px] font-semibold">
                          Live / Fake Live
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-[#FFFEF8]/10 text-[11px]">
                          Post-Match MP4
                        </span>
                      </div>
                    </div>
                  )}
                  {idx === 1 && (
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-[#C69A42] text-[#17231B] p-2.5 text-xs font-bold text-center">
                        Goal
                      </div>
                      <div className="rounded-lg bg-[#789E42] p-2.5 text-xs font-bold text-center">
                        Shot Saved
                      </div>
                      <div className="rounded-lg bg-[#B56A4D] p-2.5 text-xs font-bold text-center">
                        Turnover
                      </div>
                      <div className="rounded-lg bg-[#718C4B] p-2.5 text-xs font-bold text-center">
                        Corner Kick
                      </div>
                    </div>
                  )}
                  {idx === 2 && (
                    <div className="space-y-2">
                      <div className="rounded-lg bg-[#DCE8C9] text-[#17231B] px-3 py-2 text-[11px] font-semibold">
                        3 of 5 opponent shots occurred after a turnover.
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span>Top 3 Highlight Clips</span>
                        <span className="text-[#C69A42] font-semibold">Ready</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-5 px-1">
                  <h3 className="font-display text-xl lg:text-2xl font-semibold text-[#17231B]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#596258] leading-[1.6]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 2: Fitur Bento Layout */}
      {SITE_CONFIG.sectionsEnabled.bentoFeatures && (
        <section id="fitur" className="relative z-10 mx-auto w-full max-w-[1192px] min-w-0 px-6 pb-16 sm:pb-20 lg:px-0 lg:pb-[110px]">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch">
            {/* Left: Heading + 2 Sub-Cards */}
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-8">
              <div className="space-y-4 max-w-xl">
                <span className="inline-block px-4 py-2 rounded-full border border-[#D9DCCF] bg-[#FFFEF8]/70 backdrop-blur-md text-xs font-medium text-[#596258]">
                  {bento.eyebrow}
                </span>
                <h2 className="font-display text-[34px] sm:text-[44px] lg:text-[50px] font-semibold leading-[1.15] text-[#17231B]">
                  {bento.titleLead}
                  <span className="brand-underline">{bento.titleHighlight}</span>
                </h2>
                <p className="text-base text-[#596258] leading-relaxed">{bento.subtitle}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                {bento.smallCards.map((card) => (
                  <div
                    key={card.title}
                    className="glass-card min-w-0 rounded-2xl p-5 flex flex-col justify-between min-h-[210px] sm:p-7"
                  >
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#17231B]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#596258] leading-[1.65]">
                        {card.desc}
                      </p>
                    </div>
                    <div className="pt-4 flex justify-end">
                      <a
                        href="#preview"
                        className="w-10 h-10 rounded-full bg-[#FFFEF8] border border-[#D9DCCF] flex items-center justify-center text-[#17231B] hover:text-[#789E42] transition-colors"
                        aria-label={card.title}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Tall Showcase Card */}
            <div className="glass-card w-full min-w-0 rounded-2xl p-5 flex flex-col justify-between sm:p-7 lg:w-[420px] lg:shrink-0">
              <div className="h-[240px] rounded-[16px] bg-[#17231B] p-4 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>TELESTRATION & COURT MAP</span>
                  <span className="text-[#C69A42] font-semibold">Stylus Ready</span>
                </div>
                <svg viewBox="0 0 320 140" className="w-full h-28" fill="none" aria-hidden="true">
                  <rect x="6" y="6" width="308" height="128" rx="4" stroke="#526044" strokeWidth="1.5" />
                  <line x1="160" y1="6" x2="160" y2="134" stroke="#526044" strokeWidth="1.5" />
                  <circle cx="160" cy="70" r="24" stroke="#526044" strokeWidth="1.5" />
                  <path d="M128 66 Q165 44 205 62" stroke="#C8EF78" strokeWidth="2.5" strokeLinecap="round" />
                  <rect x="208" y="48" width="48" height="40" rx="4" stroke="#B56A4D" strokeWidth="2" strokeDasharray="4 4" />
                  <circle cx="124" cy="68" r="6" fill="#FFFEF8" />
                  <circle cx="228" cy="64" r="5" fill="#789E42" />
                </svg>
                <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#FFFEF8]/10 text-[11px] text-white">
                  <span>Freehand, Box, Circle, Arrow</span>
                  <span className="text-[#C8EF78]">Yellow / Red / White</span>
                </div>
              </div>

              <div className="pt-6">
                <h3 className="font-display text-2xl font-semibold text-[#17231B]">
                  {bento.tallCard.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#596258] leading-[1.65]">
                  {bento.tallCard.desc}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Section 3: Keunggulan (3 Frosted Cards with Soft Gradient Icon Square) */}
      {SITE_CONFIG.sectionsEnabled.keunggulan && (
        <section className="relative z-10 mx-auto w-full max-w-[1192px] min-w-0 px-6 pb-16 sm:pb-20 lg:px-0 lg:pb-[110px]">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-2 rounded-full border border-[#D9DCCF] bg-[#FFFEF8]/70 backdrop-blur-md text-xs font-medium text-[#596258]">
              {keu.eyebrow}
            </span>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {keu.cards.map((card, idx) => {
              const Icon = KEUNGGULAN_ICONS[idx % KEUNGGULAN_ICONS.length];
              return (
                <div
                  key={card.title}
                  className="glass-card rounded-2xl px-7 py-9 flex flex-col justify-between gap-14"
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#F3F2E8] to-[#DCE8C9] flex items-center justify-center">
                    <Icon className="w-8 h-8 text-[#789E42]" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#17231B]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#596258] leading-[1.65]">{card.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
