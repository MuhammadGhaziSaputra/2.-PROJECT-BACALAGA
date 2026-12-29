import React from 'react';
import {
  Grid,
  Zap,
  PenTool,
  BarChart3,
  MapPin,
  Database,
} from 'lucide-react';
import {
  CATEGORY_STYLES,
  DEFAULT_16_BUTTONS,
  type Language,
  OPTIONAL_BUTTON_BANK,
  SITE_CONFIG,
  type TagCategory,
  TRANSLATIONS,
} from '../data/landingContent';

interface WorkflowAndFeaturesProps {
  lang: Language;
}

const FEATURE_ICONS = [Grid, Zap, PenTool, BarChart3, MapPin, Database];

export const WorkflowAndFeatures: React.FC<WorkflowAndFeaturesProps> = ({ lang }) => {
  const wf = TRANSLATIONS[lang].workflow;
  const ft = TRANSLATIONS[lang].features;
  const bb = TRANSLATIONS[lang].buttonBank;

  return (
    <>
      {SITE_CONFIG.sectionsEnabled.workflowSteps && (
        <section id="workflow" className="py-16 sm:py-20 bg-[#FFFEF8] border-y border-[#D9DCCF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <p className="text-xs font-bold uppercase tracking-wider text-[#718C4B] mb-2">
                {wf.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#17231B] tracking-tight">
                {wf.title}
              </h2>
              <p className="mt-3 text-base text-[#596258]">{wf.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {wf.steps.map((s) => (
                <div
                  key={s.step}
                  className="rounded-2xl bg-[#F3F2E8] border border-[#D9DCCF] p-6 relative"
                >
                  <span className="tnum inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#17231B] text-white font-bold text-sm mb-4">
                    {s.step}
                  </span>
                  <h3 className="text-lg font-bold text-[#17231B]">{s.title}</h3>
                  <p className="mt-2 text-sm text-[#596258] leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {SITE_CONFIG.sectionsEnabled.features && (
        <section id="features" className="py-16 sm:py-20 bg-[#F3F2E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <p className="text-xs font-bold uppercase tracking-wider text-[#789E42] mb-2">
                {ft.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#17231B] tracking-tight">
                {ft.title}
              </h2>
              <p className="mt-3 text-base text-[#596258]">{ft.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ft.items.map((item, idx) => {
                const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#FFFEF8] border border-[#D9DCCF] p-6 shadow-2xs hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#DCE8C9] text-[#789E42] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#F3F2E8] border border-[#D9DCCF] text-[11px] font-semibold text-[#596258]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#17231B]">{item.title}</h3>
                    <p className="mt-2 text-sm text-[#596258] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {SITE_CONFIG.sectionsEnabled.buttonBankShowcase && (
        <section className="py-16 sm:py-20 bg-[#FFFEF8] border-y border-[#D9DCCF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4E6A50] mb-2">
                {bb.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#17231B] tracking-tight">
                {bb.title}
              </h2>
              <p className="mt-2.5 text-base text-[#596258]">{bb.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(Object.keys(CATEGORY_STYLES) as TagCategory[]).map((cat) => {
                const st = CATEGORY_STYLES[cat];
                const defaults = DEFAULT_16_BUTTONS.filter((b) => b.category === cat);
                const optionals = OPTIONAL_BUTTON_BANK[cat];
                return (
                  <div
                    key={cat}
                    className={`rounded-2xl bg-[#F3F2E8] border border-[#D9DCCF] border-l-[4px] ${st.accentBorderClass} p-5`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-bold text-[#17231B]">{st.name}</h3>
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: st.hex }}
                      />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {defaults.map((b) => (
                        <span
                          key={b.id}
                          className="px-2.5 py-1 rounded-lg bg-[#FFFEF8] border border-[#D9DCCF] text-xs font-semibold text-[#17231B]"
                        >
                          {b.label}
                        </span>
                      ))}
                      {optionals.slice(0, 4).map((opt) => (
                        <span
                          key={opt}
                          className="px-2.5 py-1 rounded-lg bg-[#FFFEF8]/60 border border-dashed border-[#CBD5E1] text-xs font-medium text-[#596258]"
                        >
                          + {opt}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-6 text-xs text-[#596258] font-medium">{bb.note}</p>
          </div>
        </section>
      )}
    </>
  );
};
