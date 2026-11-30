import { Reveal } from './Reveal';

export function BrandStatementSection() {
  return (
    <section
      aria-label="Manifesto Literasi GIBEI FSH"
      className="relative overflow-hidden bg-[#7A0000] py-16 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle Geometric Background Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-15"
      >
        <svg viewBox="0 0 400 400" fill="none" className="h-full w-full" preserveAspectRatio="xMaxYMid slice">
          <path d="M80 400L320 0M180 400L420 0M-20 400L220 0" stroke="#FFFFFF" strokeWidth="1.5" />
          <rect x="260" y="60" width="90" height="90" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-5">
            <span className="font-display text-xs font-extrabold uppercase tracking-[0.22em] text-red-100">
              01 // MANIFESTO LITERASI
            </span>
            <span className="rounded-full border border-white/25 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
              FSH • UIN Jakarta
            </span>
          </div>

          <h2 className="mt-8 font-display text-[2.15rem] font-extrabold leading-[0.96] tracking-[-0.035em] sm:mt-12 sm:text-[3.75rem] lg:text-[5rem]">
            <span className="block text-white">LEARN THE MARKET.</span>
            <span className="block text-outline-burgundy">UNDERSTAND THE VALUE.</span>
            <span className="block text-white">BUILD THE FUTURE.</span>
          </h2>

          <div className="mt-10 grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-red-100 sm:col-span-4">
              Identitas &amp; Tujuan Kami
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-red-50/90 sm:col-span-8 sm:text-lg">
              GIBEI FSH hadir untuk mematahkan anggapan bahwa pasar modal hanya milik mahasiswa ekonomi. Di ruang ini, mahasiswa hukum, syariah, dan lintas fakultas belajar membaca instrumen keuangan secara kritis, legal, etis, dan terukur.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
