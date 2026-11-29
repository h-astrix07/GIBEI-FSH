import { CheckCircle2, Compass, ShieldCheck, Target } from 'lucide-react';
import type { AboutItem } from '../types/content';
import { DraftBadge } from './DraftBadge';

interface AboutSectionProps {
  items: AboutItem[];
}

export function AboutSection({ items }: AboutSectionProps) {
  const overview = items.find((i) => i.category === 'overview');
  const literacy = items.find((i) => i.category === 'literacy');
  const vision = items.find((i) => i.category === 'vision');
  const missions = items.filter((i) => i.category === 'mission');
  const values = items.filter((i) => i.category === 'value');

  return (
    <section id="about" className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#7A0000]">
            02 • Tentang Kami
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl">
            Jembatan Literasi Pasar Modal di Lingkungan Fakultas Syariah &amp; Hukum
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Mengenalkan dunia pasar modal secara jernih, etis, dan inklusif — sehingga mahasiswa dari berbagai latar belakang keilmuan memiliki bekal literasi finansial yang kuat.
          </p>
        </div>

        {/* Overview & Literacy Role */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {overview ? (
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#7A0000]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <DraftBadge status={overview.status} />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[#1E293B]">
                {overview.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {overview.content}
              </p>
            </article>
          ) : null}

          {literacy ? (
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-[#1E293B]">
                  <ShieldCheck className="h-5 w-5 text-[#7A0000]" aria-hidden="true" />
                </span>
                <DraftBadge status={literacy.status} />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-[#1E293B]">
                {literacy.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {literacy.content}
              </p>
            </article>
          ) : null}
        </div>

        {/* Vision & Mission */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {vision ? (
            <article className="rounded-3xl border border-[#7A0000]/15 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A0000]">
                  <Target className="h-4 w-4" aria-hidden="true" />
                  Visi Organisasi
                </div>
                <DraftBadge status={vision.status} label="Draft Generik" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#1E293B]">
                {vision.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                {vision.content}
              </p>
              {vision.notes ? (
                <p className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-slate-500">
                  Catatan: {vision.notes}
                </p>
              ) : null}
            </article>
          ) : null}

          {missions.length > 0 ? (
            <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg font-bold text-[#1E293B]">
                  Misi &amp; Arah Gerak
                </h3>
                <DraftBadge
                  status={missions.some((m) => m.status === 'DRAFT') ? 'DRAFT' : 'APPROVED'}
                  label="Draft — dapat disunting di Excel"
                />
              </div>
              <ul className="mt-5 space-y-4">
                {missions.map((mission) => (
                  <li key={mission.key} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#7A0000]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#1E293B]">{mission.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                        {mission.content}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ) : null}
        </div>

        {/* Organizational Values */}
        {values.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {values.map((val, idx) => (
              <div
                key={val.key}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition duration-200 hover:border-[#7A0000]/30 hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold tracking-wider text-[#7A0000]">
                    0{idx + 1} • NILAI
                  </span>
                  <DraftBadge status={val.status} label="Draft" />
                </div>
                <h4 className="mt-2 font-display text-base font-bold text-[#1E293B]">
                  {val.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{val.content}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
