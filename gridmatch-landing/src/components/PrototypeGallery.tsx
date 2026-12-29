import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import {
  type Language,
  PROTOTYPE_CAPTURES,
  type ScreenCapture,
  TRANSLATIONS,
} from '../data/landingContent';

interface PrototypeGalleryProps {
  lang: Language;
}

export const PrototypeGallery: React.FC<PrototypeGalleryProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].gallery;
  const [selected, setSelected] = useState<ScreenCapture | null>(null);

  return (
    <section id="prototipe" className="bg-[#F3F2E8] pb-16 sm:pb-20 lg:pb-[110px]">
      <div className="mx-auto w-full max-w-[1192px] min-w-0 px-6 lg:px-0">
        <div className="text-center max-w-[640px] mx-auto mb-12 space-y-4">
          <span className="inline-block px-4 py-2 rounded-full border border-[#D9DCCF] bg-[#FFFEF8]/70 backdrop-blur-md text-xs font-medium text-[#596258]">
            {t.eyebrow}
          </span>
          <h2 className="font-display text-[32px] sm:text-[42px] font-semibold leading-[1.15] text-[#17231B]">
            {t.title}
          </h2>
          <p className="text-base text-[#596258]">{t.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROTOTYPE_CAPTURES.map((cap) => (
            <button
              key={cap.id}
              type="button"
              onClick={() => setSelected(cap)}
              className="group min-w-0 text-left rounded-2xl bg-[#FFFEF8] border border-[#D9DCCF] p-4 hover:border-[#789E42]/40 hover:shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition-all cursor-pointer flex flex-col justify-between sm:p-5"
            >
              <div>
                <div className="rounded-xl overflow-hidden bg-[#17231B] aspect-[16/10] mb-4">
                  <img
                    src={cap.image}
                    alt={cap.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#17231B]">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#596258] leading-relaxed">
                  {cap.subtitle}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#789E42]">
                <span>{cap.badge}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#17231B]/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-5xl w-full bg-[#FFFEF8] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#17231B] text-white px-4 py-3 flex items-center justify-between">
              <div className="text-sm font-semibold">
                <span className="text-[#BDEB77] mr-2">{selected.badge}</span>
                {selected.title}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 rounded-lg hover:bg-[#FFFEF8]/10 cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full max-h-[78vh] object-contain bg-[#17231B]"
            />
          </div>
        </div>
      )}
    </section>
  );
};
