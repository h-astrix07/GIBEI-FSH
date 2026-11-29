import { useMemo, useState } from 'react';
import { Calculator, Info } from 'lucide-react';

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
      aria-labelledby="simulator-heading"
      className="border-b border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-xs sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            {/* Left Controls */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7A0000]/20 bg-red-50 px-3 py-1 text-xs font-semibold text-[#7A0000]">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                Fitur Edukasi Interaktif
              </div>

              <h2
                id="simulator-heading"
                className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#1E293B] sm:text-3xl"
              >
                Kalkulator Simulasi Setoran Rutin
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Lihat bagaimana kedisiplinan menyisihkan dana secara rutin setiap bulan membentuk total akumulasi pokok dari waktu ke waktu.
              </p>

              <div className="mt-7 space-y-6">
                {/* Monthly deposit input */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="monthly-deposit-input"
                      className="text-sm font-semibold text-[#1E293B]"
                    >
                      Nominal Setoran Bulanan
                    </label>
                    <span className="font-display text-lg font-extrabold text-[#7A0000]">
                      {formatRupiah(safeMonthly)}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                      id="monthly-deposit-range"
                      type="range"
                      min={50000}
                      max={5000000}
                      step={50000}
                      value={Math.min(Math.max(safeMonthly, 50000), 5000000)}
                      onChange={(e) => setMonthlyDeposit(Number(e.target.value))}
                      aria-label="Geser nominal setoran bulanan"
                      className="h-2 w-full cursor-pointer accent-[#7A0000]"
                    />
                    <div className="relative shrink-0 sm:w-44">
                      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">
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
                        className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] py-2 pl-9 pr-3 text-sm font-semibold text-[#1E293B]"
                      />
                    </div>
                  </div>
                </div>

                {/* Duration in months */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="months-input"
                      className="text-sm font-semibold text-[#1E293B]"
                    >
                      Lama Periode Setoran (Bulan)
                    </label>
                    <span className="font-display text-lg font-extrabold text-[#1E293B]">
                      {safeMonths} Bulan
                    </span>
                  </div>

                  <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                      id="months-range"
                      type="range"
                      min={1}
                      max={60}
                      step={1}
                      value={Math.min(safeMonths, 60)}
                      onChange={(e) => setMonths(Number(e.target.value))}
                      aria-label="Geser jumlah bulan"
                      className="h-2 w-full cursor-pointer accent-[#7A0000]"
                    />
                    <input
                      id="months-input"
                      type="number"
                      min={1}
                      max={120}
                      step={1}
                      value={safeMonths}
                      onChange={(e) => setMonths(Math.max(1, Number(e.target.value)))}
                      className="w-full shrink-0 rounded-xl border border-slate-300 bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#1E293B] sm:w-28"
                    />
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {MONTH_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setMonths(preset)}
                        className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition ${
                          safeMonths === preset
                            ? 'bg-[#7A0000] text-white'
                            : 'border border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-[#7A0000]/40 hover:text-[#7A0000]'
                        }`}
                      >
                        {preset} Bulan
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Result Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Total Akumulasi Setoran Pokok
                </p>

                <p className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#7A0000] sm:text-4xl">
                  {formatRupiah(totalAccumulated)}
                </p>

                <p className="mt-1.5 text-xs text-slate-500">
                  Setara menyisihkan sekitar{' '}
                  <strong className="font-semibold text-[#1E293B]">
                    {formatRupiah(weeklyEquivalent)}
                  </strong>{' '}
                  per minggu selama {safeMonths} bulan.
                </p>

                {/* Linear Deposit Progression Bars */}
                <div className="mt-6 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Ilustrasi Akumulasi Setoran (Tanpa Return)
                  </p>
                  <div className="mt-4 flex h-28 items-end gap-2">
                    {milestones.map((m, idx) => (
                      <div key={`${m.month}-${idx}`} className="flex flex-1 flex-col items-center gap-1.5">
                        <div className="flex h-20 w-full items-end">
                          <div
                            className="w-full rounded-t-md bg-[#7A0000] transition-all duration-200"
                            style={{
                              height: `${Math.max(14, m.heightPct)}%`,
                              opacity: 0.45 + idx * 0.11,
                            }}
                            title={`Bulan ke-${m.month}: ${formatRupiah(m.total)}`}
                          />
                        </div>
                        <span className="text-[10px] font-medium text-slate-500">Bln {m.month}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Explicit Educational Disclaimer */}
                <div
                  role="note"
                  className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/75 p-3.5 text-xs leading-relaxed text-amber-950"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                  <p>
                    <strong>Disclaimer Edukasi:</strong> Kalkulator ini hanya simulasi aritmetika setoran rutin (nominal × jumlah bulan). Tidak menghitung imbal hasil, tidak memprediksi pergerakan pasar, dan tidak menjanjikan keuntungan.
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
