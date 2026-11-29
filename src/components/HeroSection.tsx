import { ArrowRight, BookOpenCheck, Handshake, Sparkles, UserPlus } from 'lucide-react';
import type { GlobalContent, HeroContent } from '../types/content';
import { DraftBadge } from './DraftBadge';

interface HeroSectionProps {
  global: GlobalContent;
  hero: HeroContent;
  logoPath: string;
  onQuickContactClick: (topic?: string) => void;
}

export function HeroSection({
  global,
  hero,
  logoPath,
  onQuickContactClick,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-slate-200 bg-white pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:48px_48px] opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#7A0000]/[0.04] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {global.prototypeNotice ? (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/75 px-4 py-2.5 text-xs text-amber-900 sm:text-sm">
            <p className="font-medium">{global.prototypeNotice}</p>
            <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 shadow-xs">
              Dikelola via Excel
            </span>
          </div>
        ) : null}

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#7A0000]/20 bg-red-50 px-3.5 py-1 text-xs font-semibold text-[#7A0000]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {hero.badgeText}
              </span>
              <DraftBadge status={hero.status} />
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-[#1E293B] sm:text-5xl lg:text-[3.35rem]">
              {hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {hero.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={hero.primaryCtaTarget}
                className="inline-flex items-center gap-2 rounded-xl bg-[#7A0000] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#B91C1C] hover:shadow-md"
              >
                {hero.primaryCtaLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={hero.secondaryCtaTarget}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#1E293B] transition duration-200 hover:-translate-y-0.5 hover:border-[#7A0000]/40 hover:bg-slate-50"
              >
                {hero.secondaryCtaLabel}
              </a>
            </div>

            {/* Startup-style audience shortcut actions */}
            <div className="mt-8 border-t border-slate-200/80 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Akses Cepat Mahasiswa &amp; Mitra
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onQuickContactClick('Tanya Rekrutmen / Daftar SPM')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#1E293B] transition hover:border-[#7A0000]/40 hover:bg-red-50/60 hover:text-[#7A0000] sm:text-sm"
                >
                  <UserPlus className="h-4 w-4 text-[#7A0000]" aria-hidden="true" />
                  {hero.recruitCtaLabel}
                </button>
                <button
                  type="button"
                  onClick={() => onQuickContactClick('Kolaborasi / Lomba / Pelatihan')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#1E293B] transition hover:border-[#7A0000]/40 hover:bg-red-50/60 hover:text-[#7A0000] sm:text-sm"
                >
                  <Handshake className="h-4 w-4 text-[#7A0000]" aria-hidden="true" />
                  {hero.partnerCtaLabel}
                </button>
              </div>
            </div>
          </div>

          {/* Right Visual Column — Clean Editorial Market Chart Illustration (no fake prices/returns) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-slate-200 bg-[#F8FAFC] p-5 shadow-sm sm:p-6">
              {/* Top identity header inside visual card */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={logoPath}
                    alt="Identitas GIBEI FSH"
                    className="h-11 w-11 rounded-xl border border-slate-200 bg-white object-contain p-1"
                  />
                  <div>
                    <p className="font-display text-sm font-bold text-[#1E293B]">
                      {global.siteName}
                    </p>
                    <p className="text-xs text-slate-500">Literasi &amp; Edukasi Pasar Modal</p>
                  </div>
                </div>
                <span className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#7A0000]">
                  Ilustrasi Visual
                </span>
              </div>

              {/* Decorative SVG Market Trajectory + Stepped Geometric Bars */}
              <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-4">
                <svg
                  viewBox="0 0 440 240"
                  fill="none"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Ilustrasi dekoratif grafik pasar modal dan geometri inisial GIBEI"
                >
                  {/* Reference Grid */}
                  <path
                    d="M24 44H416M24 92H416M24 140H416M24 188H416"
                    stroke="#F1F5F9"
                    strokeWidth="1.5"
                  />
                  {/* Decorative Area Curve */}
                  <path
                    d="M36 184C82 174 114 134 158 128C202 122 232 94 274 88C316 82 350 56 404 42V188H36V184Z"
                    fill="url(#heroChartGradient)"
                  />
                  {/* Stepped Geometric Bars (echoing GIBEI G-mark) */}
                  <rect x="44" y="148" width="28" height="40" rx="6" fill="#FEE2E2" />
                  <rect x="92" y="132" width="28" height="56" rx="6" fill="#FECACA" />
                  <rect x="140" y="114" width="28" height="74" rx="6" fill="#FCA5A5" />
                  <rect x="188" y="122" width="28" height="66" rx="6" fill="#F87171" />
                  <rect x="236" y="96" width="28" height="92" rx="6" fill="#B91C1C" opacity="0.88" />
                  <rect x="284" y="76" width="28" height="112" rx="6" fill="#7A0000" />
                  <rect x="332" y="88" width="28" height="100" rx="6" fill="#1E293B" opacity="0.85" />
                  <rect x="380" y="52" width="28" height="136" rx="6" fill="#7A0000" />

                  {/* Trend Line */}
                  <path
                    d="M58 144C106 130 144 108 194 112C244 116 276 74 322 68C358 63 378 52 394 42"
                    stroke="#1E293B"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <circle cx="298" cy="76" r="5" fill="#FFFFFF" stroke="#7A0000" strokeWidth="3" />
                  <circle cx="394" cy="42" r="6" fill="#7A0000" stroke="#FFFFFF" strokeWidth="2.5" />

                  <defs>
                    <linearGradient
                      id="heroChartGradient"
                      x1="220"
                      y1="42"
                      x2="220"
                      y2="188"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#7A0000" stopOpacity="0.14" />
                      <stop offset="1" stopColor="#7A0000" stopOpacity="0.01" />
                    </linearGradient>
                  </defs>
                </svg>
                <p className="mt-2 text-center text-[11px] font-medium text-slate-500">
                  {hero.visualCaption}
                </p>
              </div>

              {/* Two compact fintech-style educational cards */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <div className="flex items-center gap-2 text-[#7A0000]">
                    <BookOpenCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-wide">Pemula Friendly</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Dirancang agar mahasiswa hukum, syariah, &amp; jurusan lain mudah memahami dasar investasi.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <div className="flex items-center gap-2 text-[#1E293B]">
                    <Handshake className="h-4 w-4 shrink-0 text-[#7A0000]" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-wide">Ruang Kolaborasi</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    Terbuka untuk seminar bersama, kompetisi pasar modal, riset, dan pelatihan mahasiswa.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
