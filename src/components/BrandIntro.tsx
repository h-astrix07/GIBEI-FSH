import { useCallback, useEffect, useState } from 'react';

interface BrandIntroProps {
  logoPath: string;
  logoAlt: string;
  siteName: string;
  institutionName?: string;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

export function BrandIntro({ logoPath, logoAlt, siteName }: BrandIntroProps) {
  const [reducedMotion] = useState<boolean>(() => prefersReducedMotion());
  const [phase, setPhase] = useState<'active' | 'exiting' | 'done'>('active');
  const [logoError, setLogoError] = useState(false);

  const dismiss = useCallback(() => {
    setPhase((prev) => (prev === 'done' ? 'done' : 'exiting'));
  }, []);

  useEffect(() => {
    if (phase !== 'active') return;

    // Longer loading-style intro (~3.8s active + exit curtain)
    const activeDuration = reducedMotion ? 1600 : 3800;
    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, activeDuration);

    // Failsafe guarantee so the overlay can never get stuck
    const hardFailsafeTimer = window.setTimeout(() => {
      setPhase('done');
    }, activeDuration + 750);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(hardFailsafeTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dismiss, phase, reducedMotion]);

  useEffect(() => {
    if (phase !== 'exiting') return;
    const unmountTimer = window.setTimeout(() => {
      setPhase('done');
    }, reducedMotion ? 220 : 540);
    return () => window.clearTimeout(unmountTimer);
  }, [phase, reducedMotion]);

  if (phase === 'done') return null;

  const transitionClass = reducedMotion
    ? phase === 'exiting'
      ? 'pointer-events-none opacity-0 transition-opacity duration-200'
      : 'opacity-100'
    : phase === 'exiting'
    ? 'pointer-events-none -translate-y-full transition-transform duration-500'
    : 'translate-y-0 transition-transform duration-500';

  return (
    <div
      role="region"
      aria-label={`Pengantar identitas ${siteName}`}
      onClick={dismiss}
      style={{ transitionTimingFunction: 'cubic-bezier(0.76, 0, 0.24, 1)' }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#0B0D11] px-6 py-8 text-white ${transitionClass}`}
    >
      {/* Frame 1: Deliberate Branded Background (Never blank white) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px]"
      />
      <div
        aria-hidden="true"
        className="intro-atmosphere pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(122,0,0,0.52)_0%,rgba(122,0,0,0.14)_48%,transparent_72%)] sm:h-[580px] sm:w-[580px]"
      />

      {/* Top Coordinate Header + Non-Blocking Skip Button */}
      <div className="relative z-10 flex w-full max-w-7xl items-center justify-between">
        <span className="inline-flex items-center gap-2 font-display text-[11px] font-extrabold uppercase tracking-[0.22em] text-red-400">
          <span className="h-2 w-2 rounded-full bg-[#DC2626]" aria-hidden="true" />
          GIBEI FSH // INTRO
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            dismiss();
          }}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-white/25 bg-white/5 px-4 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-200 transition hover:border-white hover:text-white"
        >
          Lewati
        </button>
      </div>

      {/* Center Stage: Frame 2 (Logo Reveal) & Frame 3 (Staggered Brand Text) */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="relative flex items-center justify-center p-6 sm:p-8">
          {/* Geometric Corner Brackets assembling around the logo */}
          <svg
            viewBox="0 0 180 180"
            fill="none"
            aria-hidden="true"
            className={`${reducedMotion ? 'opacity-100' : 'intro-brackets-in'} pointer-events-none absolute inset-0 h-full w-full`}
          >
            <path d="M10 38V10H38" stroke="#DC2626" strokeWidth="2.5" />
            <path d="M142 10H170V38" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" />
            <path d="M10 142V170H38" stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" />
            <path d="M142 170H170V142" stroke="#DC2626" strokeWidth="2.5" />
          </svg>

          {/* Actual Cropped Official GIBEI Logo inside crisp white medallion */}
          <div
            className={`${reducedMotion ? 'opacity-100' : 'intro-logo-reveal'} relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/20 bg-white p-4 shadow-[0_0_70px_rgba(185,28,28,0.45)] sm:h-32 sm:w-32 sm:p-5`}
          >
            {!logoError ? (
              <img
                src={logoPath}
                alt={logoAlt}
                width={128}
                height={128}
                loading="eager"
                decoding="sync"
                onError={() => setLogoError(true)}
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="font-display text-5xl font-extrabold text-[#7A0000]">G</span>
            )}
          </div>
        </div>

        {/* Staggered Brand Typography */}
        <div className="mt-4 overflow-hidden px-2">
          <p
            className={`${reducedMotion ? 'opacity-100' : 'intro-text-reveal'} font-display text-lg font-extrabold tracking-tight text-white sm:text-2xl`}
          >
            Galeri Investasi Bursa Efek Indonesia
          </p>
        </div>

        <div className="mt-1.5 overflow-hidden px-2">
          <p
            className={`${reducedMotion ? 'opacity-100' : 'intro-subtext-reveal'} font-display text-xs font-bold uppercase tracking-[0.18em] text-red-300 sm:text-sm`}
          >
            Fakultas Syariah dan Hukum UIN Jakarta
          </p>
        </div>
      </div>

      {/* Bottom Progress Horizon Bar (Loading-style) */}
      <div className="relative z-10 flex w-full max-w-xs flex-col items-center gap-3">
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className={`${reducedMotion ? 'w-full' : 'intro-line-expand w-full'} h-full rounded-full bg-gradient-to-r from-[#7A0000] via-[#DC2626] to-white`}
          />
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-slate-300">
          <span
            aria-hidden="true"
            className="h-2 w-2 animate-pulse rounded-full bg-[#DC2626]"
          />
          <span>Memuat Ruang Literasi...</span>
        </div>
      </div>
    </div>
  );
}
