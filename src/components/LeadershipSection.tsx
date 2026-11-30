import type { LeadershipItem } from '../types/content';
import { DraftBadge } from './DraftBadge';
import { Reveal } from './Reveal';

interface LeadershipSectionProps {
  director: LeadershipItem | null;
  divisions: LeadershipItem[];
}

export function LeadershipSection({ director, divisions }: LeadershipSectionProps) {
  return (
    <section
      id="leadership"
      className="relative overflow-hidden border-b border-[#1E293B]/10 bg-[#F3F0EA] py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-6 border-b border-[#1E293B]/15 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#7A0000]">
                07 // STRUKTUR ORGANISASI
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#1E293B] sm:text-5xl">
                Kepemimpinan &amp; Divisi.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#1E293B]/75 lg:col-span-5">
              Direktur Utama berada di posisi puncak, diikuti divisi-divisi pelaksana. Seluruh nama, foto, dan uraian tugas dapat disunting lewat sheet <code className="font-semibold text-[#1E293B]">LEADERSHIP</code>.
            </p>
          </div>

          {/* Tier 1: Direktur Utama Sculpted Showcase */}
          {director ? (
            <div className="mt-10">
              <article className="relative overflow-hidden rounded-2xl bg-[#14181F] p-6 text-white shadow-xl sm:p-8 lg:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#7A0000]/35 blur-2xl"
                />

                <div className="relative grid items-center gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-4 lg:col-span-3">
                    <div className="aspect-square max-w-[170px] overflow-hidden rounded-2xl border-2 border-[#7A0000] bg-white">
                      <img
                        src={director.imagePath}
                        alt={director.imageAlt}
                        width={240}
                        height={240}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-8 lg:col-span-9">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-[#7A0000] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white">
                        {director.title}
                      </span>
                      <DraftBadge status={director.status} label="Draft Struktur" />
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {director.leaderName}
                    </h3>

                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                      {director.description}
                    </p>
                  </div>
                </div>
              </article>

              {/* Architectural SVG Branch Connector */}
              {divisions.length > 0 ? (
                <div className="hidden justify-center lg:flex" aria-hidden="true">
                  <svg viewBox="0 0 800 44" fill="none" className="h-11 w-4/5">
                    <path
                      d="M400 0V20M80 20H720M80 20V44M293 20V44M507 20V44M720 20V44"
                      stroke="#7A0000"
                      strokeOpacity="0.45"
                      strokeWidth="1.75"
                    />
                  </svg>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Tier 2: Divisions Ledger */}
          {divisions.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
              {divisions.map((div, idx) => (
                <article
                  key={div.id}
                  className="group flex flex-col justify-between rounded-2xl border border-[#1E293B]/15 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-[#7A0000]/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#7A0000]">
                        {div.divisionCode || `DIV-0${idx + 1}`}
                      </span>
                      <DraftBadge status={div.status} label="Draft" />
                    </div>

                    <div className="mt-4 aspect-[3/2] w-full overflow-hidden rounded-xl border border-[#1E293B]/10 bg-[#F3F0EA]/60">
                      <img
                        src={div.imagePath}
                        alt={div.imageAlt}
                        width={240}
                        height={160}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-lg font-extrabold text-[#1E293B]">
                      {div.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#7A0000]">
                      {div.leaderName}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#1E293B]/75">
                      {div.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
