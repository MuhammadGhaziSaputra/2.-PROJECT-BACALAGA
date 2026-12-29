import React, { useState } from 'react';
import { Check, GripVertical, Lightbulb, Play, RotateCcw, Star } from 'lucide-react';
import {
  CATEGORY_STYLES,
  DEFAULT_16_BUTTONS,
  DUMMY_MATCH_PREVIEW,
  type Language,
  TRANSLATIONS,
} from '../data/landingContent';

interface InteractivePreviewProps {
  lang: Language;
}

export const InteractivePreview: React.FC<InteractivePreviewProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].preview;
  const [activeTab, setActiveTab] = useState<'tagger' | 'halftime' | 'editor'>('tagger');
  const [selectedTeam, setSelectedTeam] = useState<'Home' | 'Opponent'>('Home');
  const [toastText, setToastText] = useState<string | null>(null);
  const [selectedPinId, setSelectedPinId] = useState<string>(DUMMY_MATCH_PREVIEW.courtPins[0].id);

  const triggerPreviewToast = (label: string) => {
    setToastText(`Saved at ${DUMMY_MATCH_PREVIEW.clock}, ${label} (${selectedTeam})`);
    window.setTimeout(() => setToastText(null), 2000);
  };

  const activePin = DUMMY_MATCH_PREVIEW.courtPins.find((p) => p.id === selectedPinId);

  return (
    <section id="preview" className="bg-[#F3F2E8] pb-20 lg:pb-[110px]">
      <div className="mx-auto w-full max-w-[1192px] min-w-0 px-6 lg:px-0">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block px-4 py-2 rounded-full border border-[#D9DCCF] bg-[#FFFEF8]/70 backdrop-blur-md text-xs font-medium text-[#596258]">
              {t.eyebrow}
            </span>
            <h2 className="font-display text-[32px] sm:text-[42px] font-semibold leading-[1.15] text-[#17231B]">
              {t.title}
            </h2>
            <p className="text-base text-[#596258]">{t.subtitle}</p>
          </div>

          <div className="inline-flex p-1.5 rounded-full bg-[#FFFEF8] border border-[#D9DCCF] shadow-2xs self-start">
            {t.tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#17231B] text-white'
                    : 'text-[#596258] hover:text-[#17231B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="min-w-0 rounded-2xl bg-[#17231B] p-2 shadow-[0_24px_48px_-12px_rgba(15,23,42,0.22)] border border-slate-800 sm:p-4">
          {activeTab === 'tagger' && (
            <div className="min-w-0 rounded-[20px] overflow-hidden bg-[#F3F2E8]">
              <div className="bg-[#17231B] text-white px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 flex-wrap items-center gap-2 font-semibold text-sm">
                  <span className="min-w-0 truncate text-[#BDEB77]">{DUMMY_MATCH_PREVIEW.homeTeam}</span>
                  <span className="tnum shrink-0 rounded-lg bg-[#FFFEF8]/15 px-2.5 py-0.5 font-bold text-base">
                    {DUMMY_MATCH_PREVIEW.homeScore}
                  </span>
                  <span className="shrink-0 text-slate-400">:</span>
                  <span className="tnum shrink-0 rounded-lg bg-[#FFFEF8]/15 px-2.5 py-0.5 font-bold text-base">
                    {DUMMY_MATCH_PREVIEW.opponentScore}
                  </span>
                  <span className="min-w-0 truncate text-[#C1794B]">{DUMMY_MATCH_PREVIEW.opponentTeam}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="tnum px-3 py-1 rounded-full bg-[#FFFEF8]/10 text-xs font-semibold">
                    1H, {DUMMY_MATCH_PREVIEW.clock}
                  </span>
                  <div className="inline-flex rounded-full bg-[#FFFEF8]/10 p-0.5">
                    <button
                      type="button"
                      onClick={() => setSelectedTeam('Home')}
                      className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                        selectedTeam === 'Home' ? 'bg-[#BDEB77] text-[#17231B]' : 'text-slate-300'
                      }`}
                    >
                      HOME
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedTeam('Opponent')}
                      className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${
                        selectedTeam === 'Opponent' ? 'bg-[#C1794B] text-white' : 'text-slate-300'
                      }`}
                    >
                      OPPONENT
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerPreviewToast('Undo')}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#FFFEF8] text-[#17231B] text-xs font-semibold cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Undo
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('halftime')}
                    className="px-3 py-1 rounded-lg bg-[#C69A42] text-[#17231B] text-xs font-bold cursor-pointer"
                  >
                    Halftime Review
                  </button>
                </div>
              </div>

              <div className="p-4 grid lg:grid-cols-12 gap-4 relative">
                {toastText && (
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full bg-[#17231B] text-white text-xs font-semibold shadow-lg flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#9DCB55]" />
                    <span>{toastText}</span>
                  </div>
                )}

                <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {DEFAULT_16_BUTTONS.map((btn) => {
                    const st = CATEGORY_STYLES[btn.category];
                    return (
                      <button
                        key={btn.id}
                        type="button"
                        onClick={() => triggerPreviewToast(btn.label)}
                        style={{ borderBottomColor: st.hex }}
                        className="tactile-btn relative bg-[#FFFEF8] hover:bg-[#F3F2E8] rounded-xl border border-[#D9DCCF] border-b-[3px] px-3 py-4 flex flex-col items-center justify-center text-center cursor-pointer"
                      >
                        {btn.twoTap && (
                          <span className="absolute top-1.5 right-2 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#F3F2E8] text-[#596258]">
                            2 TAPS
                          </span>
                        )}
                        <span className="text-xs sm:text-sm font-semibold text-[#17231B]">
                          {btn.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-3 bg-[#FFFEF8] rounded-2xl border border-[#D9DCCF] p-3.5">
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#D9DCCF]">
                    <span className="text-sm font-semibold text-[#17231B]">Event Log</span>
                    <span className="tnum text-xs font-semibold text-[#596258]">
                      {DUMMY_MATCH_PREVIEW.events.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {DUMMY_MATCH_PREVIEW.events.map((ev) => (
                      <div
                        key={ev.id}
                        onClick={() => triggerPreviewToast(`Jump to ${ev.label}`)}
                        className="p-2 rounded-xl bg-[#F3F2E8] hover:bg-[#E9EBDD] transition-colors cursor-pointer flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#17231B] truncate">
                            {ev.label}
                          </div>
                          <div className="tnum text-[11px] text-[#596258]">
                            {ev.time}, {ev.team}
                          </div>
                        </div>
                        <Star
                          className={`w-3.5 h-3.5 shrink-0 ${
                            ev.starred ? 'text-[#C69A42] fill-[#C69A42]' : 'text-slate-300'
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'halftime' && (
            <div className="rounded-[20px] overflow-hidden bg-[#F3F2E8]">
              <div className="bg-[#17231B] text-white px-4 py-3 flex items-center justify-between">
                <span className="font-semibold text-sm">Halftime Review</span>
                <span className="px-3 py-1 rounded-lg bg-[#C69A42] text-[#17231B] text-xs font-bold">
                  Sync Video
                </span>
              </div>

              <div className="p-4 grid lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 space-y-4">
                  <div className="min-w-0 rounded-2xl border border-[#D9DCCF] bg-[#FFFEF8] p-3 space-y-3 sm:p-4">
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                      {DUMMY_MATCH_PREVIEW.stats.map((s) => (
                        <div
                          key={s.label}
                          className="rounded-xl bg-[#F3F2E8] border border-[#D9DCCF] p-2.5 text-center"
                        >
                          <div className="text-[11px] font-semibold text-[#596258]">{s.label}</div>
                          <div className="tnum mt-1 text-base sm:text-lg font-bold">
                            <span className="text-[#BDEB77]">{s.home}</span>
                            <span className="text-slate-400 mx-1">-</span>
                            <span className="text-[#C1794B]">{s.opponent}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl bg-[#DCE8C9] px-3.5 py-2.5 flex items-center gap-2 text-xs font-medium text-[#17231B]">
                      <Lightbulb className="w-4 h-4 text-[#789E42] shrink-0" />
                      <span>{DUMMY_MATCH_PREVIEW.autoInsight}</span>
                    </div>
                  </div>

                  <div className="bg-[#FFFEF8] rounded-2xl border border-[#D9DCCF] p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-[#17231B]">Manual Court Map</span>
                      {activePin && (
                        <span className="text-xs font-semibold text-[#789E42]">
                          {activePin.time}, {activePin.label}
                        </span>
                      )}
                    </div>
                    <div className="relative w-full aspect-[2/1] rounded-xl bg-[#ECFDF5] border-2 border-[#718C4B]/60 overflow-hidden">
                      <div className="absolute inset-y-0 left-1/2 w-[1.5px] bg-[#718C4B]/50" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full border-[1.5px] border-[#718C4B]/50" />
                      {DUMMY_MATCH_PREVIEW.courtPins.map((pin) => {
                        const st = CATEGORY_STYLES[pin.category];
                        const isSelected = pin.id === selectedPinId;
                        return (
                          <button
                            key={pin.id}
                            type="button"
                            onClick={() => setSelectedPinId(pin.id)}
                            style={{
                              left: `${pin.xPercent}%`,
                              top: `${pin.yPercent}%`,
                              backgroundColor: st.hex,
                            }}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-white text-xs font-bold flex items-center justify-center cursor-pointer transition-transform ${
                              isSelected ? 'scale-125 ring-4 ring-white' : 'hover:scale-110'
                            }`}
                          >
                            {pin.code}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 bg-[#FFFEF8] rounded-2xl border border-[#D9DCCF] p-4">
                  <h3 className="text-sm font-bold text-[#17231B] mb-3">
                    Top 3 Highlight Clips
                  </h3>
                  <div className="space-y-2.5">
                    {DUMMY_MATCH_PREVIEW.events.slice(0, 3).map((clip, idx) => {
                      const st = CATEGORY_STYLES[clip.category];
                      return (
                        <div
                          key={clip.id}
                          className="p-3 rounded-xl bg-[#F3F2E8] border border-[#D9DCCF] flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              style={{ backgroundColor: st.hex }}
                              className="w-8 h-8 rounded-lg text-white font-bold text-xs flex items-center justify-center"
                            >
                              #{idx + 1}
                            </span>
                            <div>
                              <div className="text-sm font-semibold text-[#17231B]">
                                {clip.label}
                              </div>
                              <div className="tnum text-xs text-[#596258]">
                                {clip.time}, {clip.team}
                              </div>
                            </div>
                          </div>
                          <span className="w-8 h-8 rounded-full bg-[#789E42] text-white flex items-center justify-center">
                            <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'editor' && (
            <div className="rounded-[20px] overflow-hidden bg-[#F3F2E8]">
              <div className="bg-[#17231B] text-white px-4 py-3 flex items-center justify-between">
                <span className="font-semibold text-sm">Board Editor</span>
                <span className="text-xs text-slate-300">Drag buttons from Button Bank</span>
              </div>

              <div className="p-4 grid lg:grid-cols-12 gap-4">
                <div className="lg:col-span-5 bg-[#FFFEF8] rounded-2xl border border-[#D9DCCF] p-4 space-y-3">
                  <h3 className="text-sm font-bold text-[#17231B]">Button Bank</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {DEFAULT_16_BUTTONS.map((item) => (
                      <span
                        key={item.id}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-[#F3F2E8] border border-[#D9DCCF] text-[#17231B]"
                      >
                        {item.label}
                        <Check className="w-3 h-3 text-[#718C4B]" />
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 bg-[#FFFEF8] rounded-2xl border border-[#D9DCCF] p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-[#17231B]">Active Board</h3>
                    <span className="text-xs font-semibold text-[#789E42]">16 Active Buttons</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {DEFAULT_16_BUTTONS.slice(0, 9).map((btn) => {
                      const st = CATEGORY_STYLES[btn.category];
                      return (
                        <div
                          key={btn.id}
                          style={{ borderBottomColor: st.hex }}
                          className="rounded-xl bg-[#FFFEF8] border border-[#D9DCCF] border-b-[3px] p-3 flex items-center justify-between gap-2"
                        >
                          <GripVertical className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                          <span className="text-xs font-semibold text-[#17231B] truncate">
                            {btn.label}
                          </span>
                          <span className="text-xs text-slate-400">×</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
