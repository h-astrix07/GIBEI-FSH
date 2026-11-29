import { useEffect, useState } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { ProgramItem } from '../types/content';
import { DraftBadge } from './DraftBadge';
import { DynamicIcon } from './DynamicIcon';

interface ProgramsSectionProps {
  programs: ProgramItem[];
  onQuickContactClick: (topic?: string) => void;
}

export function ProgramsSection({ programs, onQuickContactClick }: ProgramsSectionProps) {
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProgram(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="programs" className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#7A0000]">
              04 • Program &amp; Kegiatan
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
              Program Utama Edukasi &amp; Pengembangan
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Dirancang agar mahasiswa baru maupun tingkat lanjut dapat mengenal pasar modal secara bertahap, rasional, dan aplikatif.
            </p>
          </div>
          <p className="text-xs font-medium text-slate-500">
            Seluruh program dapat diperbarui melalui sheet <code className="font-semibold text-[#1E293B]">PROGRAMS</code>
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <article
              key={program.id}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition duration-200 hover:-translate-y-1 hover:border-[#7A0000]/35 hover:shadow-lg"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-[#7A0000] transition duration-200 group-hover:bg-[#7A0000] group-hover:text-white">
                    <DynamicIcon name={program.iconName} className="h-6 w-6" />
                  </span>
                  <DraftBadge status={program.status} label="Draft" />
                </div>

                <span className="mt-4 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  {program.audienceTag}
                </span>

                <h3 className="mt-3 font-display text-lg font-bold text-[#1E293B] group-hover:text-[#7A0000]">
                  {program.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {program.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedProgram(program)}
                  className="inline-flex w-full cursor-pointer items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#1E293B] transition hover:border-[#7A0000] hover:bg-[#7A0000] hover:text-white"
                >
                  <span>{program.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Program Detail Modal */}
      {selectedProgram ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="relative w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProgram(null)}
              aria-label="Tutup detail program"
              className="absolute right-5 top-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-100 hover:text-[#1E293B]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-2.5 pr-10">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#7A0000]">
                <DynamicIcon name={selectedProgram.iconName} className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {selectedProgram.audienceTag}
              </span>
              <DraftBadge status={selectedProgram.status} />
            </div>

            <h3
              id="program-modal-title"
              className="mt-4 font-display text-2xl font-extrabold text-[#1E293B]"
            >
              {selectedProgram.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {selectedProgram.description}
            </p>

            {selectedProgram.detailPoints.length > 0 ? (
              <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Cakupan Materi &amp; Aktivitas (Draft)
                </p>
                <ul className="mt-3 space-y-2.5">
                  {selectedProgram.detailPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7A0000]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="cursor-pointer rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  const topicTitle = selectedProgram.title;
                  setSelectedProgram(null);
                  onQuickContactClick(`Tanya Program: ${topicTitle}`);
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#7A0000] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B91C1C]"
              >
                Tanyakan Program Ini
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
