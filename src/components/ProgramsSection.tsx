import { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import type { ProgramItem } from '../types/content';
import { DraftBadge } from './DraftBadge';
import { DynamicIcon } from './DynamicIcon';
import { Reveal } from './Reveal';

interface ProgramsSectionProps {
  programs: ProgramItem[];
  onQuickContactClick: (topic?: string) => void;
}

function ProgramVisualArtwork({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 280 150" fill="none" className="h-auto w-full" aria-hidden="true">
        <path d="M0 30H280M0 75H280M0 120H280" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <rect x="22" y="88" width="28" height="44" rx="4" fill="#334155" />
        <rect x="64" y="68" width="28" height="64" rx="4" fill="#7A0000" />
        <rect x="106" y="48" width="28" height="84" rx="4" fill="#B91C1C" />
        <rect x="148" y="30" width="28" height="102" rx="4" fill="#DC2626" />
        <path d="M24 72L78 52L120 38L162 20L248 18" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="248" cy="18" r="5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 280 150" fill="none" className="h-auto w-full" aria-hidden="true">
        <circle cx="140" cy="75" r="52" stroke="#7A0000" strokeOpacity="0.2" strokeWidth="1.5" />
        <circle cx="140" cy="75" r="34" stroke="#7A0000" strokeWidth="2" />
        <path d="M92 75H188M140 27V123" stroke="#1E293B" strokeOpacity="0.25" strokeWidth="1.5" />
        <circle cx="140" cy="75" r="8" fill="#7A0000" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 280 150" fill="none" className="h-auto w-full" aria-hidden="true">
        <path d="M20 122L68 92L116 106L172 52L218 68L260 28" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="172" cy="52" r="6" fill="#0B0D11" stroke="#FFFFFF" strokeWidth="2.5" />
        <circle cx="260" cy="28" r="7" fill="#FFFFFF" />
        <rect x="20" y="24" width="66" height="22" rx="11" fill="rgba(255,255,255,0.16)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 280 150" fill="none" className="h-auto w-full" aria-hidden="true">
      <rect x="34" y="34" width="56" height="92" rx="6" stroke="#1E293B" strokeOpacity="0.25" strokeWidth="2" />
      <rect x="112" y="20" width="56" height="106" rx="6" fill="#14181F" />
      <rect x="190" y="48" width="56" height="78" rx="6" fill="#7A0000" />
      <path d="M18 126H262" stroke="#1E293B" strokeWidth="2" />
    </svg>
  );
}

export function ProgramsSection({ programs, onQuickContactClick }: ProgramsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(programs[0]?.id ?? null);

  return (
    <section
      id="programs"
      className="relative overflow-hidden bg-[#F3F0EA] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-6 border-b border-[#1E293B]/15 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#7A0000]">
                04 // PROGRAM UNGGULAN
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.03em] text-[#1E293B] sm:text-5xl">
                Ruang Belajar &amp; Eksplorasi Nyata.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#1E293B]/75 sm:text-base lg:col-span-5">
              Setiap program dirancang dengan pendekatan bertahap — mulai dari pengenalan instrumen dasar untuk pemula hingga riset emiten dan kunjungan industri.
            </p>
          </div>
        </Reveal>

        {/* Distinct Alternating Editorial Compositions per Program */}
        <div className="mt-12 space-y-8">
          {programs.map((program, idx) => {
            const isExpanded = expandedId === program.id;
            const numLabel = String(idx + 1).padStart(2, '0');

            // Alternate distinct visual surfaces so no two consecutive programs feel identical
            const variant = idx % 4;
            const surfaceClass =
              variant === 0
                ? 'bg-[#14181F] text-white border-[#14181F]'
                : variant === 1
                ? 'bg-white text-[#1E293B] border-[#1E293B]/15'
                : variant === 2
                ? 'bg-[#7A0000] text-white border-[#7A0000]'
                : 'bg-white/70 text-[#1E293B] border-[#1E293B]/20';

            const isDark = variant === 0 || variant === 2;

            return (
              <Reveal key={program.id} delayMs={idx * 50}>
                <article
                  className={`group relative overflow-hidden rounded-2xl border p-6 transition duration-300 hover:-translate-y-1 sm:p-8 lg:p-10 ${surfaceClass}`}
                >
                  <div className="grid items-center gap-8 lg:grid-cols-12">
                    {/* Visual & Number Block (Alternates side on desktop) */}
                    <div
                      className={`lg:col-span-4 ${
                        idx % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <div
                        className={`relative overflow-hidden rounded-xl border p-5 ${
                          isDark
                            ? 'border-white/15 bg-black/20'
                            : 'border-[#1E293B]/10 bg-[#F3F0EA]/70'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-display text-4xl font-extrabold tracking-[-0.04em] ${
                              isDark ? 'text-white/25' : 'text-[#1E293B]/20'
                            }`}
                          >
                            {numLabel}
                          </span>
                          <span
                            className={`inline-flex h-11 w-11 items-center justify-center rounded-full ${
                              variant === 2
                                ? 'bg-white text-[#7A0000]'
                                : isDark
                                ? 'bg-[#7A0000] text-white'
                                : 'bg-[#1E293B] text-white'
                            }`}
                          >
                            <DynamicIcon name={program.iconName} className="h-5 w-5" />
                          </span>
                        </div>
                        <div className="mt-4">
                          <ProgramVisualArtwork index={variant} />
                        </div>
                      </div>
                    </div>

                    {/* Editorial Copy & Interactive Disclosure */}
                    <div
                      className={`lg:col-span-8 ${
                        idx % 2 === 1 ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${
                            variant === 2
                              ? 'bg-white/15 text-white'
                              : isDark
                              ? 'bg-red-500/20 text-red-200'
                              : 'bg-[#7A0000]/10 text-[#7A0000]'
                          }`}
                        >
                          {program.audienceTag}
                        </span>
                        <DraftBadge status={program.status} label="Draft" />
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
                        {program.title}
                      </h3>

                      <p
                        className={`mt-3 max-w-prose text-sm leading-relaxed sm:text-base ${
                          isDark ? 'text-slate-200' : 'text-[#1E293B]/80'
                        }`}
                      >
                        {program.description}
                      </p>

                      {isExpanded && program.detailPoints.length > 0 ? (
                        <div
                          id={`program-details-${program.id}`}
                          className={`mt-6 border-l-2 pl-4 sm:pl-5 ${
                            isDark ? 'border-white/40' : 'border-[#7A0000]'
                          }`}
                        >
                          <p
                            className={`text-xs font-bold uppercase tracking-[0.14em] ${
                              isDark ? 'text-white/75' : 'text-[#7A0000]'
                            }`}
                          >
                            Cakupan Aktivitas &amp; Pembelajaran
                          </p>
                          <ul className="mt-2.5 space-y-2">
                            {program.detailPoints.map((point) => (
                              <li
                                key={point}
                                className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                                  isDark ? 'text-slate-100' : 'text-[#1E293B]/85'
                                }`}
                              >
                                <Check
                                  className={`mt-1 h-4 w-4 shrink-0 ${
                                    isDark ? 'text-red-300' : 'text-[#7A0000]'
                                  }`}
                                  aria-hidden="true"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : program.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`program-details-${program.id}`}
                          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 text-xs font-bold uppercase tracking-wider transition duration-200 ${
                            isDark
                              ? 'bg-white text-[#14181F] hover:bg-red-100'
                              : 'bg-[#1E293B] text-white hover:bg-[#7A0000]'
                          }`}
                        >
                          <span>{isExpanded ? 'Tutup Rincian' : program.ctaLabel}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => onQuickContactClick(`Tanya Program: ${program.title}`)}
                          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-5 text-xs font-bold uppercase tracking-wider transition duration-200 ${
                            isDark
                              ? 'border-white/30 text-white hover:border-white hover:bg-white/10'
                              : 'border-[#1E293B]/25 text-[#1E293B] hover:border-[#7A0000] hover:text-[#7A0000]'
                          }`}
                        >
                          <span>Tanyakan Program</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
