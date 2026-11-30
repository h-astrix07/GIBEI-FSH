import type { AboutItem } from '../types/content';
import { DraftBadge } from './DraftBadge';
import { Reveal } from './Reveal';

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
    <section
      id="about"
      className="relative overflow-hidden bg-[#F3F0EA] py-16 sm:py-24 lg:py-32"
    >
      {/* Subtle Outlined Ghost Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-10 hidden select-none font-display text-[9rem] font-extrabold leading-none tracking-[-0.05em] text-outline-dark lg:block"
      >
        LITERASI
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
            {/* Left Overlapping Dark Monolith + Values */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-3 -left-3 h-full w-full rounded-2xl bg-[#7A0000]/15 sm:-bottom-4 sm:-left-4"
                />
                <div className="relative rounded-2xl bg-[#14181F] p-7 text-white shadow-xl sm:p-9">
                  <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-red-400">
                    02 // TENTANG GIBEI FSH
                  </p>
                  <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-4xl">
                    Menghubungkan Kampus dengan Realitas Pasar Modal.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    Berawal dari ruang edukasi mahasiswa Fakultas Syariah dan Hukum, GIBEI FSH tumbuh sebagai komunitas belajar investasi yang rasional, terbuka, dan menjunjung integritas hukum maupun etika syariah.
                  </p>

                  {/* Decorative geometric bar accent */}
                  <div className="mt-7 flex items-end gap-2 border-t border-white/10 pt-6" aria-hidden="true">
                    <span className="h-4 w-6 rounded-xs bg-white/15" />
                    <span className="h-7 w-6 rounded-xs bg-white/25" />
                    <span className="h-10 w-6 rounded-xs bg-[#7A0000]" />
                    <span className="h-14 w-6 rounded-xs bg-[#DC2626]" />
                    <span className="ml-auto font-display text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      FSH • UIN JAKARTA
                    </span>
                  </div>
                </div>
              </div>

              {/* Values Ledger below Dark Monolith */}
              {values.length > 0 ? (
                <div className="mt-10 pl-1">
                  <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#7A0000]">
                    Prinsip Dasar
                  </p>
                  <dl className="mt-4 divide-y divide-[#1E293B]/15 border-y border-[#1E293B]/15">
                    {values.map((val, idx) => (
                      <div
                        key={val.key}
                        className="group py-4 transition-colors duration-150 hover:bg-white/40"
                      >
                        <dt className="flex items-center justify-between gap-2">
                          <span className="font-display text-base font-extrabold text-[#1E293B]">
                            <span className="mr-3 text-xs font-extrabold text-[#7A0000]">
                              0{idx + 1}
                            </span>
                            {val.title}
                          </span>
                          <DraftBadge status={val.status} label="Draft" />
                        </dt>
                        <dd className="mt-1.5 pl-7 text-sm leading-relaxed text-[#1E293B]/75">
                          {val.content}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </div>

            {/* Right Asymmetric Editorial Narrative + Vision/Mission */}
            <div className="space-y-10 lg:col-span-7 lg:pt-4">
              {overview ? (
                <article>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#7A0000]">
                      Profil Organisasi
                    </span>
                    <DraftBadge status={overview.status} />
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-3xl">
                    {overview.title}
                  </h3>
                  <p className="mt-3 max-w-prose text-base leading-relaxed text-[#1E293B]/80 sm:text-[17px]">
                    {overview.content}
                  </p>
                </article>
              ) : null}

              {literacy ? (
                <article className="border-t border-[#1E293B]/15 pt-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#7A0000]">
                      Peran Edukasi
                    </span>
                    <DraftBadge status={literacy.status} />
                  </div>
                  <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-[#1E293B] sm:text-2xl">
                    {literacy.title}
                  </h3>
                  <p className="mt-3 max-w-prose text-base leading-relaxed text-[#1E293B]/80">
                    {literacy.content}
                  </p>
                </article>
              ) : null}

              {/* Vision & Mission Editorial Composition */}
              <div className="grid gap-8 border-t-2 border-[#1E293B] pt-8 sm:grid-cols-12">
                {vision ? (
                  <article className="relative sm:col-span-5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-3 right-0 select-none font-display text-7xl font-extrabold text-[#1E293B]/[0.05]"
                    >
                      V
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7A0000]">
                        Visi
                      </span>
                      <DraftBadge status={vision.status} label="Draft Generik" />
                    </div>
                    <p className="mt-3 border-l-4 border-[#7A0000] pl-4 font-display text-lg font-extrabold leading-snug text-[#1E293B]">
                      {vision.content}
                    </p>
                    {vision.notes ? (
                      <p className="mt-3 text-xs leading-relaxed text-[#1E293B]/60">
                        {vision.notes}
                      </p>
                    ) : null}
                  </article>
                ) : null}

                {missions.length > 0 ? (
                  <article className="relative sm:col-span-7">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-3 right-0 select-none font-display text-7xl font-extrabold text-[#1E293B]/[0.05]"
                    >
                      M
                    </span>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#7A0000]">
                        Misi &amp; Arah Gerak
                      </span>
                      <DraftBadge
                        status={missions.some((m) => m.status === 'DRAFT') ? 'DRAFT' : 'APPROVED'}
                        label="Draft"
                      />
                    </div>
                    <ol className="mt-3 divide-y divide-[#1E293B]/10">
                      {missions.map((mission, idx) => (
                        <li key={mission.key} className="py-3 first:pt-0 last:pb-0">
                          <p className="text-sm font-extrabold text-[#1E293B]">
                            <span className="mr-2 text-[#7A0000]">0{idx + 1}.</span>
                            {mission.title}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-[#1E293B]/75">
                            {mission.content}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </article>
                ) : null}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
