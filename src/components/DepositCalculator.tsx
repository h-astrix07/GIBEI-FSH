import { useMemo, useState } from 'react';
import { AlertTriangle, RotateCcw, TrendingUp } from 'lucide-react';
import { clampNumber, simulateInvestmentGrowth } from '../utils/investmentMath';
import { Reveal } from './Reveal';

const YEAR_PRESETS = [1, 3, 5, 10, 20, 30];
const RATE_PRESETS = [0, 5, 8, 12];

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatCompactRupiah(amount: number): string {
  if (amount >= 1_000_000_000) {
    return `Rp ${(amount / 1_000_000_000).toFixed(1).replace('.', ',')} M`;
  }
  if (amount >= 1_000_000) {
    return `Rp ${(amount / 1_000_000).toFixed(1).replace('.', ',')} Jt`;
  }
  if (amount >= 1_000) {
    return `Rp ${Math.round(amount / 1_000)} Rb`;
  }
  return `Rp ${amount}`;
}

export function DepositCalculator() {
  const [initialCapital, setInitialCapital] = useState<number>(1000000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(500000);
  const [years, setYears] = useState<number>(5);
  const [annualRatePct, setAnnualRatePct] = useState<number>(8);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const simulation = useMemo(
    () =>
      simulateInvestmentGrowth({
        initialCapital,
        monthlyContribution,
        years,
        annualRatePct,
      }),
    [initialCapital, monthlyContribution, years, annualRatePct]
  );

  const handleReset = () => {
    setInitialCapital(1000000);
    setMonthlyContribution(500000);
    setYears(5);
    setAnnualRatePct(8);
    setHoveredIndex(null);
  };

  // Chart geometry (lightweight responsive SVG)
  const chartWidth = 640;
  const chartHeight = 250;
  const padLeft = 64;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 34;
  const innerWidth = chartWidth - padLeft - padRight;
  const innerHeight = chartHeight - padTop - padBottom;

  const maxY = Math.max(
    1,
    ...simulation.series.map((pt) => Math.max(pt.portfolioValue, pt.totalContribution))
  );

  const coords = useMemo(() => {
    const count = simulation.series.length;
    return simulation.series.map((pt, idx) => {
      const x = count <= 1 ? padLeft : padLeft + (idx / (count - 1)) * innerWidth;
      const yValue = padTop + innerHeight - (pt.portfolioValue / maxY) * innerHeight;
      const yContribution = padTop + innerHeight - (pt.totalContribution / maxY) * innerHeight;
      return {
        ...pt,
        x,
        yValue,
        yContribution,
      };
    });
  }, [simulation.series, innerWidth, innerHeight, maxY]);

  const valueLinePath = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.yValue.toFixed(1)}`)
    .join(' ');

  const contributionLinePath = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.yContribution.toFixed(1)}`)
    .join(' ');

  const valueAreaPath =
    coords.length > 0
      ? `${valueLinePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padTop + innerHeight).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + innerHeight).toFixed(1)} Z`
      : '';

  const activeIdx =
    hoveredIndex !== null && hoveredIndex >= 0 && hoveredIndex < coords.length
      ? hoveredIndex
      : coords.length - 1;
  const activePoint = coords[activeIdx] ?? coords[0];

  const yTicks = [0, 0.5, 1].map((ratio) => ({
    y: padTop + innerHeight - ratio * innerHeight,
    label: formatCompactRupiah(Math.round(maxY * ratio)),
  }));

  return (
    <section
      id="simulator"
      aria-labelledby="simulator-heading"
      className="relative overflow-hidden bg-[#0B0D11] py-16 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle Radial Crimson Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(122,0,0,0.34)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-red-400">
                <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                05 // SIMULATOR PERTUMBUHAN INVESTASI
              </p>
              <h2
                id="simulator-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.03em] text-white sm:text-5xl"
              >
                Simulasi Efek Majemuk &amp; Konsistensi.
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 lg:flex-col lg:items-end">
              <p className="max-w-md text-sm leading-relaxed text-slate-300 lg:text-right">
                Bandingkan porsi dana yang Anda setor sendiri dengan potensi pertumbuhan hipotetis melalui pemajemukan bulanan.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 text-xs font-bold uppercase tracking-wider text-slate-300 transition hover:border-white hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Default
              </button>
            </div>
          </div>

          {/* Main Simulator Grid */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Controls (5 Columns) */}
            <div className="space-y-5 lg:col-span-5">
              {/* 1. Initial Capital */}
              <div className="rounded-2xl border border-white/10 bg-[#14181F] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="initial-capital-input"
                    className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-300"
                  >
                    1. Modal Awal
                  </label>
                  <span className="font-display text-lg font-extrabold text-white tabular-nums sm:text-xl">
                    {formatRupiah(simulation.initialCapital)}
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    id="initial-capital-range"
                    type="range"
                    min={0}
                    max={50000000}
                    step={500000}
                    value={Math.min(simulation.initialCapital, 50000000)}
                    onChange={(e) => setInitialCapital(Number(e.target.value))}
                    aria-label="Geser modal awal"
                    className="h-2 w-full cursor-pointer accent-[#DC2626]"
                  />
                  <div className="relative shrink-0 sm:w-40">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                      Rp
                    </span>
                    <input
                      id="initial-capital-input"
                      type="number"
                      min={0}
                      max={1000000000}
                      step={100000}
                      value={simulation.initialCapital}
                      onChange={(e) =>
                        setInitialCapital(clampNumber(Number(e.target.value), 0, 1000000000, 0))
                      }
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B0D11] py-2 pl-9 pr-3 text-sm font-bold text-white tabular-nums"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Monthly Contribution */}
              <div className="rounded-2xl border border-white/10 bg-[#14181F] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="monthly-contribution-input"
                    className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-300"
                  >
                    2. Kontribusi Bulanan
                  </label>
                  <span className="font-display text-lg font-extrabold text-white tabular-nums sm:text-xl">
                    {formatRupiah(simulation.monthlyContribution)}
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <input
                    id="monthly-contribution-range"
                    type="range"
                    min={0}
                    max={10000000}
                    step={100000}
                    value={Math.min(simulation.monthlyContribution, 10000000)}
                    onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                    aria-label="Geser kontribusi bulanan"
                    className="h-2 w-full cursor-pointer accent-[#DC2626]"
                  />
                  <div className="relative shrink-0 sm:w-40">
                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                      Rp
                    </span>
                    <input
                      id="monthly-contribution-input"
                      type="number"
                      min={0}
                      max={500000000}
                      step={50000}
                      value={simulation.monthlyContribution}
                      onChange={(e) =>
                        setMonthlyContribution(clampNumber(Number(e.target.value), 0, 500000000, 0))
                      }
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B0D11] py-2 pl-9 pr-3 text-sm font-bold text-white tabular-nums"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Investment Duration (Years) */}
              <div className="rounded-2xl border border-white/10 bg-[#14181F] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="duration-years-range"
                    className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-300"
                  >
                    3. Durasi Investasi
                  </label>
                  <span className="font-display text-lg font-extrabold text-white tabular-nums sm:text-xl">
                    {simulation.years} Tahun{' '}
                    <span className="text-xs font-semibold text-slate-400">
                      ({simulation.totalMonths} bln)
                    </span>
                  </span>
                </div>

                <input
                  id="duration-years-range"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={simulation.years}
                  onChange={(e) => setYears(Number(e.target.value))}
                  aria-label="Geser durasi investasi dalam tahun"
                  className="mt-4 h-2 w-full cursor-pointer accent-[#DC2626]"
                />

                <div className="mt-4 flex flex-wrap gap-2">
                  {YEAR_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setYears(preset)}
                      className={`min-h-[40px] cursor-pointer rounded-full px-3.5 text-xs font-bold uppercase tracking-wider transition duration-150 ${
                        simulation.years === preset
                          ? 'bg-[#7A0000] text-white'
                          : 'border border-white/15 bg-[#0B0D11] text-slate-300 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {preset} Thn
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Annual Assumed Growth Rate */}
              <div className="rounded-2xl border border-white/10 bg-[#14181F] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="annual-rate-range"
                    className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-300"
                  >
                    4. Asumsi Pertumbuhan / Tahun
                  </label>
                  <span className="font-display text-lg font-extrabold text-red-400 tabular-nums sm:text-xl">
                    {simulation.annualRatePct.toFixed(1).replace('.', ',')}%
                  </span>
                </div>

                <input
                  id="annual-rate-range"
                  type="range"
                  min={0}
                  max={20}
                  step={0.5}
                  value={simulation.annualRatePct}
                  onChange={(e) => setAnnualRatePct(Number(e.target.value))}
                  aria-label="Geser asumsi tingkat pertumbuhan tahunan"
                  className="mt-4 h-2 w-full cursor-pointer accent-[#DC2626]"
                />

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {RATE_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setAnnualRatePct(preset)}
                        className={`min-h-[40px] cursor-pointer rounded-full px-3.5 text-xs font-bold uppercase tracking-wider transition duration-150 ${
                          simulation.annualRatePct === preset
                            ? 'bg-[#7A0000] text-white'
                            : 'border border-white/15 bg-[#0B0D11] text-slate-300 hover:border-white/40 hover:text-white'
                        }`}
                      >
                        {preset}%
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-slate-400 tabular-nums">
                    Efektif/bln: {(simulation.monthlyEffectiveRate * 100).toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Right Results & Interactive Dual-Series SVG Chart (7 Columns) */}
            <div className="rounded-2xl border border-white/15 bg-[#14181F] p-6 sm:p-8 lg:col-span-7">
              {/* Primary Final Value Readout */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">
                  Estimasi Nilai Akhir (Hipotetis)
                </span>
                <span className="rounded-full border border-red-500/30 bg-[#7A0000]/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-200">
                  {simulation.years} Tahun • {simulation.annualRatePct}% / thn
                </span>
              </div>

              <p className="mt-5 font-display text-4xl font-extrabold tracking-[-0.04em] text-white tabular-nums sm:text-5xl lg:text-[3.4rem]">
                {formatRupiah(simulation.finalValue)}
              </p>

              {/* Contribution vs Hypothetical Growth Breakdown */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#0B0D11] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                      <span className="h-2.5 w-2.5 rounded-full bg-slate-400" aria-hidden="true" />
                      Total Kontribusi
                    </span>
                    <span className="text-xs font-extrabold text-slate-400 tabular-nums">
                      {simulation.contributionSharePct}%
                    </span>
                  </div>
                  <p className="mt-2 font-display text-xl font-extrabold text-white tabular-nums sm:text-2xl">
                    {formatRupiah(simulation.totalContribution)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Modal awal + {simulation.totalMonths}× setoran bulanan
                  </p>
                </div>

                <div className="rounded-xl border border-[#7A0000]/40 bg-[#7A0000]/15 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-200">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" aria-hidden="true" />
                      Estimasi Pertumbuhan
                    </span>
                    <span className="text-xs font-extrabold text-red-300 tabular-nums">
                      {simulation.growthSharePct}%
                    </span>
                  </div>
                  <p className="mt-2 font-display text-xl font-extrabold text-red-300 tabular-nums sm:text-2xl">
                    +{formatRupiah(simulation.estimatedGrowth)}
                  </p>
                  <p className="mt-0.5 text-[11px] text-red-200/75">
                    Potensi pertumbuhan majemuk hipotetis
                  </p>
                </div>
              </div>

              {/* Proportion Split Bar */}
              <div className="mt-4">
                <div
                  className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#0B0D11]"
                  role="img"
                  aria-label={`Proporsi: ${simulation.contributionSharePct}% kontribusi dan ${simulation.growthSharePct}% pertumbuhan hipotetis`}
                >
                  <div
                    className="h-full bg-slate-400 transition-all duration-300"
                    style={{ width: `${simulation.contributionSharePct}%` }}
                  />
                  <div
                    className="h-full bg-[#DC2626] transition-all duration-300"
                    style={{ width: `${simulation.growthSharePct}%` }}
                  />
                </div>
              </div>

              {/* Interactive Dual-Series SVG Chart */}
              <div className="mt-7 rounded-xl border border-white/10 bg-[#0B0D11] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                  <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold uppercase tracking-wider">
                    <span className="inline-flex items-center gap-1.5 text-red-300">
                      <span className="h-2 w-4 rounded-xs bg-[#EF4444]" aria-hidden="true" />
                      Nilai Investasi Hipotetis
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-slate-300">
                      <span className="h-0.5 w-4 border-t-2 border-dashed border-slate-400" aria-hidden="true" />
                      Total Kontribusi
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    Arahkan / ketuk grafik untuk detail
                  </span>
                </div>

                {/* Live Interactive Scrubber Readout */}
                {activePoint ? (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white/5 px-3 py-2 text-xs">
                    <span className="font-bold text-white">
                      {activePoint.year === 0 ? 'Titik Awal (Bulan 0)' : `Tahun ke-${activePoint.year} (Bulan ${activePoint.month})`}
                    </span>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums">
                      <span className="text-slate-300">
                        Setoran: <strong className="text-white">{formatRupiah(activePoint.totalContribution)}</strong>
                      </span>
                      <span className="text-red-300">
                        Nilai: <strong className="text-white">{formatRupiah(activePoint.portfolioValue)}</strong>
                      </span>
                      <span className="text-red-400">
                        Selisih: <strong>+{formatRupiah(activePoint.estimatedGrowth)}</strong>
                      </span>
                    </div>
                  </div>
                ) : null}

                {/* Lightweight Responsive SVG Chart */}
                <div className="mt-3">
                  <svg
                    viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                    className="h-auto w-full select-none overflow-visible"
                    role="img"
                    aria-label="Grafik pertumbuhan investasi hipotetis dibandingkan total kontribusi dari waktu ke waktu"
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <defs>
                      <linearGradient id="growthAreaFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#DC2626" stopOpacity="0.38" />
                        <stop offset="100%" stopColor="#DC2626" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Reference Grid & Y-Axis Labels */}
                    {yTicks.map((tick) => (
                      <g key={tick.y}>
                        <line
                          x1={padLeft}
                          y1={tick.y}
                          x2={chartWidth - padRight}
                          y2={tick.y}
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="1"
                        />
                        <text
                          x={padLeft - 8}
                          y={tick.y + 4}
                          textAnchor="end"
                          fill="#94A3B8"
                          fontSize="10"
                          fontWeight="600"
                        >
                          {tick.label}
                        </text>
                      </g>
                    ))}

                    {/* Shaded Hypothetical Value Area */}
                    {valueAreaPath ? (
                      <path d={valueAreaPath} fill="url(#growthAreaFill)" />
                    ) : null}

                    {/* Total Contribution Curve (Dashed Slate) */}
                    {contributionLinePath ? (
                      <path
                        d={contributionLinePath}
                        fill="none"
                        stroke="#94A3B8"
                        strokeWidth="2.25"
                        strokeDasharray="6 4"
                        strokeLinecap="round"
                      />
                    ) : null}

                    {/* Hypothetical Investment Value Curve (Solid Crimson) */}
                    {valueLinePath ? (
                      <path
                        d={valueLinePath}
                        fill="none"
                        stroke="#EF4444"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ) : null}

                    {/* Active Scrubber Crosshair & Dots */}
                    {activePoint ? (
                      <g>
                        <line
                          x1={activePoint.x}
                          y1={padTop}
                          x2={activePoint.x}
                          y2={padTop + innerHeight}
                          stroke="rgba(255,255,255,0.28)"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx={activePoint.x}
                          cy={activePoint.yContribution}
                          r="4.5"
                          fill="#0B0D11"
                          stroke="#94A3B8"
                          strokeWidth="2.5"
                        />
                        <circle
                          cx={activePoint.x}
                          cy={activePoint.yValue}
                          r="6"
                          fill="#EF4444"
                          stroke="#FFFFFF"
                          strokeWidth="2.5"
                        />
                      </g>
                    ) : null}

                    {/* X-Axis Start / Mid / End Labels */}
                    {coords.length > 0 ? (
                      <g>
                        <text
                          x={coords[0].x}
                          y={chartHeight - 8}
                          textAnchor="start"
                          fill="#94A3B8"
                          fontSize="10"
                          fontWeight="600"
                        >
                          Awal
                        </text>
                        {coords.length > 2 ? (
                          <text
                            x={coords[Math.floor(coords.length / 2)].x}
                            y={chartHeight - 8}
                            textAnchor="middle"
                            fill="#94A3B8"
                            fontSize="10"
                            fontWeight="600"
                          >
                            {coords[Math.floor(coords.length / 2)].label}
                          </text>
                        ) : null}
                        <text
                          x={coords[coords.length - 1].x}
                          y={chartHeight - 8}
                          textAnchor="end"
                          fill="#E2E8F0"
                          fontSize="10"
                          fontWeight="700"
                        >
                          {coords[coords.length - 1].label}
                        </text>
                      </g>
                    ) : null}

                    {/* Invisible Hit Columns for Smooth Hover/Tap Scrubbing */}
                    {coords.map((pt, idx) => {
                      const colWidth =
                        coords.length <= 1 ? innerWidth : innerWidth / Math.max(1, coords.length - 1);
                      return (
                        <rect
                          key={pt.month}
                          x={Math.max(padLeft, pt.x - colWidth / 2)}
                          y={padTop}
                          width={colWidth}
                          height={innerHeight}
                          fill="transparent"
                          className="cursor-crosshair"
                          onMouseEnter={() => setHoveredIndex(idx)}
                          onClick={() => setHoveredIndex(idx)}
                        />
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Mandatory Risk & Educational Disclaimer */}
              <div
                role="note"
                className="mt-6 flex items-start gap-3 rounded-xl border border-amber-400/30 bg-amber-400/10 px-4 py-3.5 text-xs leading-relaxed text-amber-100"
              >
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                  aria-hidden="true"
                />
                <p>
                  <strong className="text-white">Disclaimer Penting:</strong> Ini adalah simulasi edukasi hipotetis menggunakan pemajemukan bulanan konstan, <strong>bukan</strong> prediksi imbal hasil investasi nyata. Imbal hasil aktual di pasar modal bersifat tidak pasti, dapat berfluktuasi, dan berisiko mengalami kerugian. Angka yang ditampilkan tidak menjamin keuntungan apa pun.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
