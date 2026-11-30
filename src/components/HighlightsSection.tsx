import type { HighlightItem } from '../types/content';
import { DraftBadge } from './DraftBadge';
import { Reveal } from './Reveal';

interface HighlightsSectionProps {
  items: HighlightItem[];
}

function DecorativeChartMotif({ index }: { index: number }) {
  if (index % 4 === 0) {
    return (
      <svg viewBox="0 0 120 36" fill="none" className="h-8 w-28" aria-hidden="true">
        <rect x="4" y="22" width="12" height="12" rx="2" fill="#334155" />
        <rect x="24" y="16" width="12" height="18" rx="2" fill="#475569" />
        <rect x="44" y="12" width="12" height="22" rx="2" fill="#7A0000" />
        <rect x="64" y="6" width="12" height="28" rx="2" fill="#B91C1C" />
        <rect x="84" y="2" width="12" height="32" rx="2" fill="#DC2626" />
      </svg>
    );
  }
  if (index % 4 === 1) {
    return (
      <svg viewBox="0 0 120 36" fill="none" className="h-8 w-28" aria-hidden="true">
        <path
          d="M4 30C22 26 36 14 54 16C72 18 86 6 114 4"
          stroke="#DC2626"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="114" cy="4" r="3.5" fill="#FFFFFF" />
      </svg>
    );
  }
  if (index % 4 === 2) {
    return (
      <svg viewBox="0 0 120 36" fill="none" className="h-8 w-28" aria-hidden="true">
        <path d="M4 18H116" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <path
          d="M6 26L28 18L48 22L74 9L108 12"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="74" cy="9" r="3.5" fill="#DC2626" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 36" fill="none" className="h-8 w-28" aria-hidden="true">
      <circle cx="18" cy="18" r="12" stroke="#334155" strokeWidth="2" />
      <circle cx="48" cy="18" r="12" stroke="#7A0000" strokeWidth="2" />
      <circle cx="78" cy="18" r="12" stroke="#DC2626" strokeWidth="2" />
    </svg>
  );
}

export function HighlightsSection({ items }: HighlightsSectionProps) {
  const offsets = ['lg:translate-y-0', 'lg:translate-y-8', 'lg:translate-y-2', 'lg:translate-y-12'];

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="relative overflow-hidden bg-[#0B0D11] py-16 text-white sm:py-24 lg:pb-32 lg:pt-24"
    >
      {/* Background Coordinate Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-red-400">
                03 // JEJAK &amp; SKALA ORGANISASI
              </p>
              <h2
                id="highlights-heading"
                className="mt-2 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl"
              >
                Sorotan Capaian.
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-slate-400 sm:text-right">
              Seluruh angka dikelola melalui sheet <code className="font-semibold text-white">HIGHLIGHTS</code> di Excel. Angka belum terverifikasi tampil sebagai placeholder resmi.
            </p>
          </div>

          {/* Staggered Asymmetric Telemetry Columns (Not 4 identical boxes) */}
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {items.map((item, idx) => (
              <article
                key={item.id}
                className={`relative border-t-2 pt-6 transition-transform duration-300 ${
                  idx % 2 === 0 ? 'border-[#DC2626]' : 'border-white/25'
                } ${offsets[idx % offsets.length]}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-extrabold tracking-[0.18em] text-slate-400">
                    STAT // 0{idx + 1}
                  </span>
                  <DraftBadge status={item.status} label="Draft" />
                </div>

                <div className="mt-5 flex items-end justify-between gap-4">
                  <p className="font-display text-6xl font-extrabold leading-none tracking-[-0.04em] text-white tabular-nums sm:text-7xl">
                    {item.value}
                  </p>
                  <DecorativeChartMotif index={idx} />
                </div>

                <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-red-400">
                  {item.unitNote}
                </p>

                <h3 className="mt-4 font-display text-lg font-bold text-white">{item.label}</h3>

                {item.description ? (
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
