import React from 'react';
import {
  CATEGORY_STYLES,
  DUMMY_MATCH_PREVIEW,
  type Language,
  SITE_CONFIG,
  TRANSLATIONS,
} from '../data/landingContent';

interface HeroProps {
  lang: Language;
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].hero;
  const keyMoments = DUMMY_MATCH_PREVIEW.events.slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-[#F3F2E8]">
      <div className="mx-auto w-full max-w-[1192px] px-6 py-14 sm:py-20 lg:px-0 lg:py-24">
        <div className="grid min-w-0 items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="min-w-0">
            <p className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#526044]">
              <span className="h-2 w-2 rounded-full bg-[#78A83B]" />
              {lang === 'id' ? 'Analisis futsal, lebih praktis' : 'Futsal review, made practical'}
            </p>

            <h1 className="max-w-[660px] font-display text-[40px] font-bold leading-[1.05] tracking-[-0.045em] text-[#17231B] sm:text-[58px] lg:text-[68px]">
              {t.headlineLead}
              <span className="inline-block rounded-md bg-[#C8EF78] px-2 pb-1">
                {t.headlineHighlight}
              </span>
              {t.headlineEnd}
            </h1>

            <p className="mt-6 max-w-[560px] text-base leading-7 text-[#596258] sm:text-lg">
              {t.subheadline}
            </p>

            <div className="mt-8">
              <a
                href={SITE_CONFIG.ctaLinks.earlyAccessId}
                className="tactile-btn inline-flex items-center rounded-lg bg-[#17231B] px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#2A3A2D] sm:text-base"
              >
                {t.primaryCta}
              </a>
            </div>

            <div className="mt-8 grid w-full max-w-[470px] grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6">
              {t.kpis.map((kpi) => (
                <div key={kpi.value} className="border-l-[3px] border-[#9DCB55] pl-4">
                  <div className="tnum font-display text-2xl font-bold leading-none text-[#17231B] sm:text-3xl">
                    {kpi.value}
                  </div>
                  <p className="mt-2 text-sm leading-5 text-[#596258]">{kpi.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full min-w-0 max-w-[510px] lg:ml-auto">
            <div className="relative z-10 min-w-0 rounded-2xl bg-[#17231B] p-4 text-white shadow-[0_24px_55px_-22px_rgba(23,35,27,0.55)] sm:p-7">
              <div className="flex min-w-0 items-center justify-between gap-2 border-b border-white/15 pb-5 sm:gap-4">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B9C5B7]">
                    GRIDMATCH / REVIEW
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {lang === 'id' ? 'Ringkasan babak pertama' : 'First-half summary'}
                  </p>
                </div>
                <span className="shrink-0 rounded-md bg-[#C8EF78] px-2.5 py-1.5 text-xs font-bold text-[#17231B]">
                  1H, {DUMMY_MATCH_PREVIEW.clock}
                </span>
              </div>

              <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 py-5 sm:gap-3 sm:py-6">
                <span className="min-w-0 truncate text-xs font-semibold text-[#BDEB77] sm:text-sm">
                  {DUMMY_MATCH_PREVIEW.homeTeam}
                </span>
                <span className="tnum rounded-lg bg-[#FFFEF8]/10 px-2.5 py-2 text-xl font-bold tracking-wider sm:px-4 sm:text-2xl">
                  {DUMMY_MATCH_PREVIEW.homeScore}
                  <span className="mx-2 text-white/40">:</span>
                  {DUMMY_MATCH_PREVIEW.opponentScore}
                </span>
                <span className="min-w-0 truncate text-right text-xs font-semibold text-[#F2A873] sm:text-sm">
                  {DUMMY_MATCH_PREVIEW.opponentTeam}
                </span>
              </div>

              <div className="rounded-xl bg-[#243328] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B9C5B7]">
                    {lang === 'id' ? 'Momen kunci' : 'Key moments'}
                  </p>
                  <span className="text-[10px] font-medium text-[#B9C5B7]">
                    {lang === 'id' ? '3 tercatat' : '3 logged'}
                  </span>
                </div>
                <div className="space-y-2">
                  {keyMoments.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center gap-3 rounded-lg bg-[#FFFEF8]/[0.06] px-3 py-2.5"
                    >
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-sm"
                        style={{ backgroundColor: CATEGORY_STYLES[event.category].hex }}
                      />
                      <span className="tnum w-12 shrink-0 text-xs font-semibold text-[#B9C5B7]">
                        {event.time}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                        {event.label}
                      </span>
                      <span className="text-[10px] font-bold uppercase text-[#B9C5B7]">
                        {event.team === 'Home' ? 'HOME' : 'OPP'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-[#C8EF78] p-4 text-[#17231B]">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.15em]">
                  {lang === 'id' ? 'Fokus babak kedua' : 'Second-half focus'}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-5">
                  {t.reviewInsight}
                </p>
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-3 -right-3 z-0 h-28 w-28 rounded-full border-[14px] border-[#D6E8B8]" />
          </div>
        </div>
      </div>

      {SITE_CONFIG.sectionsEnabled.trustStrip && (
        <div className="border-t border-[#D9DCCF] bg-[#E9EBDD] py-5">
          <div className="mx-auto flex max-w-[1192px] flex-col items-center gap-3 px-6 lg:px-0">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#596258] sm:text-xs">
              {t.trustLabel}
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-semibold text-[#596258]">
              {t.trustItems.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
