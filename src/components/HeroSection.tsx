import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import type { GlobalContent, HeroContent } from '../types/content';
import { DraftBadge } from './DraftBadge';

interface HeroSectionProps {
  global: GlobalContent;
  hero: HeroContent;
  logoPath: string;
  onQuickContactClick: (topic?: string) => void;
}

function renderHeroHeadline(headline: string) {
  const normalized = headline.trim().toLowerCase();
  if (normalized === 'pasar modal bukan hanya untuk anak ekonomi.') {
    return (
      <>
        <span className="block">PASAR MODAL</span>
        <span className="block">BUKAN HANYA</span>
        <span className="block">UNTUK ANAK</span>
        <span className="block text-[#EF4444]">
          EKONOMI<span className="text-white">.</span>
        </span>
      </>
    );
  }
  return <span className="uppercase">{headline}</span>;
}

const TICKER_PILLARS = [
  'SEKOLAH PASAR MODAL',
  'KLINIK INVESTASI SYARIAH',
  'RISET PASAR & EMITEN',
  'KUNJUNGAN INSTITUSI',
  'TERBUKA UNTUK NON-EKONOMI',
  'PROTOTIPE UI/UX',
];

export function HeroSection({
  global,
  hero,
  logoPath,
  onQuickContactClick,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden bg-[#0B0D11] text-white"
    >
      {/* Background Layer: Subtle Coordinate Grid & Atmospheric Burgundy Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(122,0,0,0.42)_0%,rgba(122,0,0,0.08)_45%,transparent_72%)]"
      />

      {/* Outlined Ghost Typography Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-0 right-0 hidden select-none overflow-hidden whitespace-nowrap font-display text-[11rem] font-extrabold leading-none tracking-[-0.05em] text-outline-light lg:block"
      >
        GIBEI FSH // CAPITAL LITERACY
      </div>

      {/* Main Content Container */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-10 pt-8 sm:px-6 sm:pt-10 lg:px-8 lg:pb-12 lg:pt-12">
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-[#7A0000]/30 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-red-200">
              <Sparkles className="h-3 w-3 text-red-400" aria-hidden="true" />
              {hero.badgeText}
            </span>
            <DraftBadge status={hero.status} label="Prototipe Tahap Awal" />
          </div>

          <span className="hidden font-display text-xs font-bold uppercase tracking-[0.18em] text-slate-400 sm:inline">
            FSH • UIN SYARIF HIDAYATULLAH JAKARTA
          </span>
        </div>

        {/* Art-Directed Asymmetric Grid */}
        <div className="mt-8 grid items-center gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Dominant Typography & Actions */}
          <div className="relative z-10 lg:col-span-7">
            <h1 className="font-display text-[2.65rem] font-extrabold leading-[0.92] tracking-[-0.045em] text-white sm:text-[4.2rem] lg:text-[5.25rem] xl:text-[5.75rem]">
              {renderHeroHeadline(hero.headline)}
            </h1>

            <div className="mt-7 max-w-xl border-l-2 border-[#B91C1C] pl-4 sm:pl-5">
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                {hero.subheadline}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={hero.secondaryCtaTarget}
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#7A0000] px-7 text-xs font-bold uppercase tracking-[0.12em] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#B91C1C]"
              >
                {hero.secondaryCtaLabel}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href={hero.primaryCtaTarget}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 text-xs font-bold uppercase tracking-[0.12em] text-white transition duration-200 hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
              >
                {hero.primaryCtaLabel}
              </a>
            </div>

            {/* Quick Audience Action Links */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
              <button
                type="button"
                onClick={() => onQuickContactClick('Tanya Rekrutmen / Daftar SPM')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-slate-300 underline decoration-red-500/50 underline-offset-4 transition-colors duration-150 hover:text-white"
              >
                {hero.recruitCtaLabel}
                <ArrowDownRight className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onQuickContactClick('Kolaborasi / Lomba / Pelatihan')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-slate-300 underline decoration-red-500/50 underline-offset-4 transition-colors duration-150 hover:text-white"
              >
                {hero.partnerCtaLabel}
                <ArrowDownRight className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Overlapping Art-Directed Visual Anchor (Burgundy Monolith + Layered Market Geometry) */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Back Layer: Bold Burgundy Visual Anchor Block */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-3 top-6 left-6 rounded-2xl bg-[#7A0000] sm:-bottom-5 sm:-right-5 sm:top-8 sm:left-8"
              />

              {/* Front Layer: Obsidian Architectural Market Canvas */}
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#14181F] p-5 shadow-2xl sm:p-6">
                {/* Corner coordinate markers */}
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={logoPath}
                      alt="Identitas GIBEI FSH"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-lg bg-white object-contain p-1"
                    />
                    <div>
                      <p className="font-display text-sm font-extrabold uppercase tracking-tight text-white">
                        {global.shortName}
                      </p>
                      <p className="text-[11px] font-medium text-slate-400">
                        Galeri Investasi BEI • FSH
                      </p>
                    </div>
                  </div>
                  <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-red-300">
                    IDX // EDUKASI
                  </span>
                </div>

                {/* Sculptural SVG: Stepped G-Mark Geometry + Animated Trajectory Curve */}
                <div className="relative mt-5">
                  <svg
                    viewBox="0 0 420 260"
                    fill="none"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Visual dekoratif grafik pasar modal dan geometri inisial GIBEI"
                  >
                    {/* Subtle Grid */}
                    <path
                      d="M0 52H420M0 104H420M0 156H420M0 208H420M84 0V260M168 0V260M252 0V260M336 0V260"
                      stroke="rgba(255,255,255,0.06)"
                      strokeWidth="1"
                    />

                    {/* Area Under Trajectory */}
                    <path
                      d="M28 214C76 196 112 154 162 146C212 138 242 98 292 88C332 80 364 56 396 36V228H28V214Z"
                      fill="url(#obsidianHeroGrad)"
                    />

                    {/* G-inspired Stepped Monolith Bars */}
                    <rect x="34" y="168" width="30" height="60" rx="4" fill="#1E293B" />
                    <rect x="80" y="144" width="30" height="84" rx="4" fill="#334155" />
                    <rect x="126" y="122" width="30" height="106" rx="4" fill="#7A0000" opacity="0.85" />
                    <rect x="172" y="132" width="30" height="96" rx="4" fill="#1E293B" />
                    <rect x="218" y="96" width="30" height="132" rx="4" fill="#991B1B" />
                    <rect x="264" y="74" width="30" height="154" rx="4" fill="#B91C1C" />
                    <rect x="310" y="88" width="30" height="140" rx="4" fill="#7A0000" />
                    <rect x="356" y="42" width="30" height="186" rx="4" fill="#DC2626" />

                    {/* Animated Draw-In Trajectory Line */}
                    <path
                      d="M28 206C76 190 112 148 162 140C212 132 242 90 292 80C332 72 364 48 396 30"
                      stroke="#FFFFFF"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="animate-draw-stroke"
                    />
                    <circle cx="292" cy="80" r="5.5" fill="#0B0D11" stroke="#FFFFFF" strokeWidth="2.5" />
                    <circle cx="396" cy="30" r="7" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />

                    <defs>
                      <linearGradient
                        id="obsidianHeroGrad"
                        x1="212"
                        y1="36"
                        x2="212"
                        y2="228"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#DC2626" stopOpacity="0.32" />
                        <stop offset="1" stopColor="#DC2626" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Decorative Coordinate Labels (Explicitly Non-Data Editorial Markers) */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px]">
                  <span className="font-bold uppercase tracking-[0.14em] text-slate-300">
                    01 // NON-EKONOMI WELCOME
                  </span>
                  <span className="font-medium text-slate-400">{hero.visualCaption}</span>
                </div>
              </div>

              {/* Overlapping Floating Micro-Badge (Desktop ambient float) */}
              <div className="animate-subtle-float relative -mt-4 ml-4 inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-[#1E293B] px-4 py-2.5 shadow-xl sm:absolute sm:-left-8 sm:bottom-10 sm:mt-0 sm:ml-0">
                <span className="h-2.5 w-2.5 rounded-full bg-[#DC2626]" aria-hidden="true" />
                <div>
                  <p className="font-display text-xs font-extrabold uppercase tracking-wider text-white">
                    Syariah &amp; Hukum
                  </p>
                  <p className="text-[11px] text-slate-300">Literasi Pasar Modal Rasional</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Ticker-Like Conceptual Strip (Zero fake stock numbers) */}
      <div className="relative border-t border-white/10 bg-[#14181F]/90 py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            {TICKER_PILLARS.slice(0, 4).map((pillar) => (
              <span key={pillar} className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#DC2626]" aria-hidden="true" />
                {pillar}
              </span>
            ))}
          </div>
          <span className="hidden text-slate-500 xl:inline">
            {global.prototypeNotice ? 'PROTOTIPE UI/UX • DATA EXCEL' : global.tagline}
          </span>
        </div>
      </div>
    </section>
  );
}
