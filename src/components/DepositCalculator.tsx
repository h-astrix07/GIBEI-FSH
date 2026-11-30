import { useMemo, useState } from 'react';
import { Calculator, Info } from 'lucide-react';
import { Reveal } from './Reveal';

const MONTH_PRESETS = [6, 12, 24, 36, 60];

function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function DepositCalculator() {
  const [monthlyDeposit, setMonthlyDeposit] = useState<number>(250000);
  const [months, setMonths] = useState<number>(12);

  const safeMonthly = Number.isFinite(monthlyDeposit) && monthlyDeposit >= 0 ? monthlyDeposit : 0;
  const safeMonths =
    Number.isFinite(months) && months >= 1 ? Math.min(Math.round(months), 120) : 1;

  const totalAccumulated = safeMonthly * safeMonths;
  const weeklyEquivalent = Math.round(safeMonthly / 4);

  const milestones = useMemo(() => {
    const steps = 6;
    return Array.from({ length: steps }, (_, idx) => {
      const m = Math.max(1, Math.round(((idx + 1) / steps) * safeMonths));
      return {
        month: m,
        total: safeMonthly * m,
        heightPct: Math.round(((idx + 1) / steps) * 100),
      };
    });
  }, [safeMonthly, safeMonths]);

  return (
    <section
      id="simulator"
      aria-labelledby="simulator-heading"
      className="relative overflow-hidden bg-[#0B0D11] py-16 text-white sm:py-24 lg:py-28"
    >
      {/* Subtle Radial Crimson Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(122,0,0,0.34)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid gap-6 border-b border-white/10 pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-red-400">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                05 // SIMULATOR SETORAN RUTIN
              </p>
              <h2
                id="simulator-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.03] tracking-[-0.03em] text-white sm:text-5xl"
              >
                Disiplin Konsisten dalam Angka.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-300 lg:col-span-5">
              Simulasikan bagaimana kebiasaan menyisihkan nominal rutin setiap bulan membentuk total akumulasi pokok tanpa bergantung pada janji keuntungan.
            </p>
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Interactive Controls */}
            <div className="space-y-8 lg:col-span-6">
              <div className="rounded-2xl border border-white/10 bg-[#14181F] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="monthly-deposit-input"
                    className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-300"
                  >
                    Setoran Bulanan
                  </label>
                  <span className="font-display text-2xl font-extrabold text-white tabular-nums">
                    {formatRupiah(safeMonthly)}
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <input
                    id="monthly-deposit-range"
                    type="range"
                    min={50000}
                    max={5000000}
                    step={50000}
                    value={Math.min(Math.max(safeMonthly, 50000), 5000000)}
                    onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
                    aria-label="Geser nominal setoran bulanan"
                    className="h-2 w-full cursor-pointer accent-[#DC2626]"
                  />
                  <div className="relative shrink-0 sm:w-44">
                    <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                      Rp
                    </span>
                    <input
                      id="monthly-deposit-input"
                      type="number"
                      min={0}
                      max={100000000}
                      step={50000}
                      value={safeMonthly}
                      onChange={(e) => setMonthlyDeposit(Math.max(0, Number(e.target.value)))}
                      className="min-h-[44px] w-full rounded-xl border border-white/15 bg-[#0B0D11] py-2 pl-10 pr-3 text-sm font-bold text-white tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#14181F] p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label
                    htmlFor="months-input"
                    className="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-300"
                  >
                    Periode Menabung
                  </label>
                  <span className="font-display text-2xl font-extrabold text-white tabular-nums">
                    {safeMonths} Bulan
                  </span>
                </div>

                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <input
                    id="months-range"
                    type="range"
                    min={1}
                    max={60}
                    step={1}
                    value={Math.min(safeMonths, 60)}
                    onChange={(e) => setMonths(Number(e.target.value))}
                    aria-label="Geser jumlah bulan"
                    className="h-2 w-full cursor-pointer accent-[#DC2626]"
                  />
                  <input
                    id="months-input"
                    type="number"
                    min={1}
                    max={120}
                    step={1}
                    value={safeMonths}
                    onChange={(e) => setMonths(Math.max(1, Number(e.target.value)))}
                    className="min-h-[44px] w-full shrink-0 rounded-xl border border-white/15 bg-[#0B0D11] px-3.5 py-2 text-sm font-bold text-white tabular-nums sm:w-28"
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {MONTH_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setMonths(preset)}
                      className={`min-h-[44px] cursor-pointer rounded-full px-4 text-xs font-bold uppercase tracking-wider transition duration-150 ${
                        safeMonths === preset
                          ? 'bg-[#7A0000] text-white'
                          : 'border border-white/15 bg-[#0B0D11] text-slate-300 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {preset} Bln
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Telemetry Output & Visual Accumulation Chart */}
            <div className="rounded-2xl border border-white/15 bg-[#14181F] p-6 sm:p-8 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-400">
                  Akumulasi Setoran Pokok
                </span>
                <span className="rounded-full bg-[#7A0000]/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-200">
                  {safeMonths} Bulan
                </span>
              </div>

              <p className="mt-5 font-display text-4xl font-extrabold tracking-[-0.04em] text-white tabular-nums sm:text-5xl lg:text-[3.5rem]">
                {formatRupiah(totalAccumulated)}
              </p>

              <p className="mt-2 text-sm text-slate-300">
                Setara menyisihkan{' '}
                <strong className="font-bold text-white tabular-nums">
                  {formatRupiah(weeklyEquivalent)}
                </strong>{' '}
                per minggu secara konsisten.
              </p>

              {/* Visual Accumulation Chart */}
              <div className="mt-8 rounded-xl border border-white/10 bg-[#0B0D11] p-4 sm:p-5">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  <span>Grafik Akumulasi Linear</span>
                  <span className="text-red-400">Tanpa Return</span>
                </div>

                <div className="mt-5 flex h-32 items-end gap-3">
                  {milestones.map((m, idx) => (
                    <div
                      key={`${m.month}-${idx}`}
                      className="flex flex-1 flex-col items-center gap-2"
                    >
                      <div className="flex h-24 w-full items-end">
                        <div
                          className="w-full rounded-t-md bg-gradient-to-t from-[#7A0000] to-[#EF4444] transition-all duration-300"
                          style={{
                            height: `${Math.max(16, m.heightPct)}%`,
                            opacity: 0.45 + idx * 0.11,
                          }}
                          title={`Bulan ke-${m.month}: ${formatRupiah(m.total)}`}
                        />
                      </div>
                      <span className="text-[11px] font-bold text-slate-400 tabular-nums">
                        B{m.month}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                role="note"
                className="mt-6 flex items-start gap-3 border-l-2 border-amber-400 bg-white/5 px-4 py-3 text-xs leading-relaxed text-slate-300"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                <p>
                  <strong className="text-white">Disclaimer Edukasi:</strong> Kalkulator ini hanya menghitung perkalian setoran rutin pokok (nominal × bulan). Tidak menghitung imbal hasil, dividen, maupun menjanjikan keuntungan investasi.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
