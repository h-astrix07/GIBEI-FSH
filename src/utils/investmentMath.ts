export interface SimulationInput {
  initialCapital: number;
  monthlyContribution: number;
  years: number;
  annualRatePct: number;
}

export interface SimulationPoint {
  month: number;
  year: number;
  label: string;
  totalContribution: number;
  portfolioValue: number;
  estimatedGrowth: number;
}

export interface SimulationResult {
  initialCapital: number;
  monthlyContribution: number;
  years: number;
  totalMonths: number;
  annualRatePct: number;
  monthlyEffectiveRate: number;
  totalContribution: number;
  finalValue: number;
  estimatedGrowth: number;
  contributionSharePct: number;
  growthSharePct: number;
  series: SimulationPoint[];
}

export function clampNumber(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(Math.max(value, min), max);
}

/**
 * Simulates monthly compounding where:
 * - Initial capital is invested at t = 0.
 * - Monthly contributions are added at the end of each monthly period.
 * - Annual effective return r_a is converted to monthly effective return:
 *   r_m = (1 + r_a)^(1/12) - 1
 */
export function simulateInvestmentGrowth(input: SimulationInput): SimulationResult {
  const initialCapital = clampNumber(Math.round(input.initialCapital), 0, 1_000_000_000, 0);
  const monthlyContribution = clampNumber(
    Math.round(input.monthlyContribution),
    0,
    500_000_000,
    0
  );
  const years = clampNumber(Math.round(input.years), 1, 30, 1);
  const annualRatePct = clampNumber(input.annualRatePct, 0, 20, 0);

  const totalMonths = years * 12;
  const annualRateDecimal = annualRatePct / 100;
  const monthlyEffectiveRate =
    annualRateDecimal <= 0 ? 0 : Math.pow(1 + annualRateDecimal, 1 / 12) - 1;

  let portfolioValue = initialCapital;
  let totalContribution = initialCapital;

  const series: SimulationPoint[] = [
    {
      month: 0,
      year: 0,
      label: 'Awal',
      totalContribution: Math.round(totalContribution),
      portfolioValue: Math.round(portfolioValue),
      estimatedGrowth: 0,
    },
  ];

  // Record yearly points (plus initial t=0) so chart stays crisp & lightweight up to 30 years
  for (let m = 1; m <= totalMonths; m += 1) {
    if (monthlyEffectiveRate > 0) {
      portfolioValue = portfolioValue * (1 + monthlyEffectiveRate) + monthlyContribution;
    } else {
      portfolioValue += monthlyContribution;
    }
    totalContribution += monthlyContribution;

    if (m % 12 === 0 || m === totalMonths) {
      const year = m / 12;
      const roundedContribution = Math.round(totalContribution);
      const roundedValue = Math.round(portfolioValue);
      series.push({
        month: m,
        year,
        label: `Thn ${year}`,
        totalContribution: roundedContribution,
        portfolioValue: roundedValue,
        estimatedGrowth: Math.max(0, roundedValue - roundedContribution),
      });
    }
  }

  const finalContribution = Math.round(totalContribution);
  const finalValue = Math.round(portfolioValue);
  const estimatedGrowth = Math.max(0, finalValue - finalContribution);

  const contributionSharePct =
    finalValue > 0 ? Math.round((finalContribution / finalValue) * 100) : 100;
  const growthSharePct = Math.max(0, 100 - contributionSharePct);

  return {
    initialCapital,
    monthlyContribution,
    years,
    totalMonths,
    annualRatePct,
    monthlyEffectiveRate,
    totalContribution: finalContribution,
    finalValue,
    estimatedGrowth,
    contributionSharePct,
    growthSharePct,
    series,
  };
}
