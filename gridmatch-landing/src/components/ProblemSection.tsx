import React from 'react';
import { type Language, TRANSLATIONS } from '../data/landingContent';

interface ProblemSectionProps {
  lang: Language;
}

export const ProblemSection: React.FC<ProblemSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].problem;

  return (
    <section id="problem" className="py-16 sm:py-20 bg-[#FFFEF8] border-b border-[#D9DCCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-[#789E42] mb-2">
            {t.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#17231B] tracking-tight">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-[#596258]">{t.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-[#F3F2E8] border border-[#D9DCCF] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="tnum text-3xl sm:text-4xl font-bold text-[#789E42]">
                  {stat.value}
                </div>
                <h3 className="mt-2 text-base font-semibold text-[#17231B]">
                  {stat.label}
                </h3>
              </div>
              <p className="mt-3 text-sm text-[#596258] leading-relaxed">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
