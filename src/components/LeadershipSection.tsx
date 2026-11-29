import { Users } from 'lucide-react';
import type { LeadershipItem } from '../types/content';
import { DraftBadge } from './DraftBadge';

interface LeadershipSectionProps {
  director: LeadershipItem | null;
  divisions: LeadershipItem[];
}

export function LeadershipSection({ director, divisions }: LeadershipSectionProps) {
  return (
    <section
      id="leadership"
      className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#7A0000]">
            06 • Struktur &amp; Tim
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
            Bagan Struktur Organisasi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Kerangka struktur awal menempatkan Direktur Utama di posisi puncak diikuti divisi pelaksana. Nama pengurus, deskripsi divisi, dan foto dapat diubah langsung melalui sheet <code className="font-semibold text-[#1E293B]">LEADERSHIP</code>.
          </p>
        </div>

        {/* Tier 1: DIREKTUR UTAMA */}
        {director ? (
          <div className="mt-12 flex flex-col items-center">
            <article className="w-full max-w-md rounded-3xl border-2 border-[#7A0000]/25 bg-white p-6 text-center shadow-sm">
              <div className="flex justify-center">
                <DraftBadge status={director.status} label="Draft Struktur" />
              </div>

              <div className="mx-auto mt-4 h-24 w-24 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
                <img
                  src={director.imagePath}
                  alt={director.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <span className="mt-4 inline-block rounded-full bg-[#7A0000] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                {director.title}
              </span>

              <h3 className="mt-3 font-display text-lg font-bold text-[#1E293B]">
                {director.leaderName}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-600">{director.description}</p>
            </article>

            {/* Org-chart vertical & horizontal connector */}
            {divisions.length > 0 ? (
              <div className="hidden w-full max-w-5xl flex-col items-center lg:flex" aria-hidden="true">
                <div className="h-8 w-0.5 bg-slate-300" />
                <div className="h-0.5 w-3/4 bg-slate-300" />
                <div className="grid w-full grid-cols-4">
                  {divisions.slice(0, 4).map((d) => (
                    <div key={d.id} className="flex justify-center">
                      <div className="h-6 w-0.5 bg-slate-300" />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Tier 2: DIVISI-DIVISI */}
        {divisions.length > 0 ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
            {divisions.map((div) => (
              <article
                key={div.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-[#7A0000]/30 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-[#1E293B]">
                      <Users className="h-3.5 w-3.5 text-[#7A0000]" aria-hidden="true" />
                      {div.divisionCode || 'DIVISI'}
                    </span>
                    <DraftBadge status={div.status} label="Draft" />
                  </div>

                  <div className="mt-4 aspect-[3/2] w-full overflow-hidden rounded-2xl border border-slate-100 bg-[#F8FAFC]">
                    <img
                      src={div.imagePath}
                      alt={div.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <h3 className="mt-4 font-display text-base font-bold text-[#1E293B]">
                    {div.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#7A0000]">{div.leaderName}</p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {div.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
