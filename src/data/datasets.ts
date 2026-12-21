export interface DataPoint {
  timeHr: number;
  population: number; // log10(cells/mL) or normalized relative units
  od600: number; // Optical density at 600 nm (illustrative)
  substrate: number; // Remaining nutrient (g/L, illustrative)
  phase: 'Lag' | 'Log' | 'Stationary' | 'Decline';
}

export interface MicrobialDataset {
  id: string;
  name: string;
  shortLabel: string;
  category: 'Growth Curve' | 'Environmental Comparison' | 'Fermentation Kinetics';
  organism: string;
  conditionSummary: string;
  temperatureC: number;
  ph: number;
  oxygenLevel: string;
  isSynthetic: true;
  methodologyNote: string;
  scientificMeaning: string;
  unitLabel: string;
  accentColor: string;
  data: DataPoint[];
}

function generateLogisticGrowthDataset(opts: {
  id: string;
  name: string;
  shortLabel: string;
  category: MicrobialDataset['category'];
  organism: string;
  conditionSummary: string;
  temperatureC: number;
  ph: number;
  oxygenLevel: string;
  lagEndHr: number;
  logRate: number;
  carryingCap: number;
  stationaryEndHr: number;
  declineRate: number;
  s0: number;
  n0: number;
  accentColor: string;
  methodologyNote: string;
  scientificMeaning: string;
}): MicrobialDataset {
  const data: DataPoint[] = [];
  for (let t = 0; t <= 48; t += 2) {
    let pop: number;
    let phase: DataPoint['phase'];
    if (t <= opts.lagEndHr) {
      // Gentle adaptation phase
      const frac = t / Math.max(opts.lagEndHr, 1);
      pop = opts.n0 + 0.14 * frac * frac;
      phase = 'Lag';
    } else if (t <= opts.stationaryEndHr) {
      const dt = t - opts.lagEndHr;
      const denom = 1 + ((opts.carryingCap - (opts.n0 + 0.14)) / Math.max(opts.n0 + 0.14, 0.1)) * Math.exp(-opts.logRate * dt);
      pop = opts.carryingCap / denom;
      phase = pop < opts.carryingCap * 0.92 ? 'Log' : 'Stationary';
    } else {
      const dtDecay = t - opts.stationaryEndHr;
      pop = opts.carryingCap * Math.exp(-opts.declineRate * dtDecay);
      phase = 'Decline';
    }

    const growthProgress = Math.min(1, Math.max(0, (pop - opts.n0) / (opts.carryingCap - opts.n0)));
    const substrate = Math.max(
      0.08,
      opts.s0 * (t <= opts.stationaryEndHr ? 1 - 0.88 * Math.pow(growthProgress, 1.05) : 0.12 * Math.exp(-0.04 * (t - opts.stationaryEndHr))),
    );
    const od600 = Number(Math.max(0.03, (pop / 9.2) * 1.42).toFixed(3));

    data.push({
      timeHr: t,
      population: Number(pop.toFixed(2)),
      od600,
      substrate: Number(substrate.toFixed(2)),
      phase,
    });
  }

  return {
    id: opts.id,
    name: opts.name,
    shortLabel: opts.shortLabel,
    category: opts.category,
    organism: opts.organism,
    conditionSummary: opts.conditionSummary,
    temperatureC: opts.temperatureC,
    ph: opts.ph,
    oxygenLevel: opts.oxygenLevel,
    isSynthetic: true,
    methodologyNote: opts.methodologyNote,
    scientificMeaning: opts.scientificMeaning,
    unitLabel: 'Illustrative log₁₀(cells/mL)',
    accentColor: opts.accentColor,
    data,
  };
}

export const GROWTH_PHASES = [
  {
    id: 'Lag',
    number: '01',
    name: 'Lag Phase',
    color: '#5BA8B5',
    summary: 'Metabolic adaptation without immediate net cell division.',
    details:
      'Cells sense the new chemical environment, synthesize required enzymes, repair cellular components, and build intracellular pools of ATP and nucleotides before doubling begins.',
  },
  {
    id: 'Log',
    number: '02',
    name: 'Log (Exponential) Phase',
    color: '#65DFBD',
    summary: 'Balanced, rapid division at the maximum rate supported by conditions.',
    details:
      'When nutrients are abundant and inhibitors are low, populations double at a constant generation time. Growth plots as a straight line on a semi-logarithmic axis.',
  },
  {
    id: 'Stationary',
    number: '03',
    name: 'Stationary Phase',
    color: '#E9B872',
    summary: 'Dynamic equilibrium: cell division rate balances cell death rate.',
    details:
      'Limiting nutrients deplete and metabolic byproducts (such as organic acids) accumulate. Cells activate stress-response pathways and redirect energy toward maintenance.',
  },
  {
    id: 'Decline',
    number: '04',
    name: 'Decline (Death) Phase',
    color: '#E8828A',
    summary: 'Viable population falls exponentially as stress overwhelms repair.',
    details:
      'Severe starvation, toxic waste accumulation, or unfavorable pH reduces viability faster than remaining cells can divide. Some lineages survive via dormancy or persister states.',
  },
] as const;

export const MICRO_DATASETS: MicrobialDataset[] = [
  generateLogisticGrowthDataset({
    id: 'baseline-aerobic-batch',
    name: 'Aerobic Heterotroph — Baseline Batch Curve',
    shortLabel: 'Baseline (28 °C, Aerobic)',
    category: 'Growth Curve',
    organism: 'Model aquatic bacterium (e.g., Pseudomonas-like)',
    conditionSummary: 'Neutral pH 7.0 · 28 °C · Well-aerated · Rich dissolved carbon',
    temperatureC: 28,
    ph: 7.0,
    oxygenLevel: 'High (8.0 mg/L)',
    lagEndHr: 4,
    logRate: 0.34,
    carryingCap: 8.9,
    stationaryEndHr: 32,
    declineRate: 0.032,
    s0: 10,
    n0: 5.2,
    accentColor: '#65DFBD',
    methodologyNote:
      'Synthetic educational dataset generated via a piecewise logistic–exponential decay curve to illustrate the four classic closed-batch bacterial growth phases. Not experimental laboratory output.',
    scientificMeaning:
      'With abundant dissolved oxygen and optimal temperature, the lag phase is short (~4 h), exponential doubling reaches a high carrying capacity (~8.9 log units), and stationary phase lasts ~12 h before carbon depletion triggers gradual decline.',
  }),
  generateLogisticGrowthDataset({
    id: 'low-temp-aerobic',
    name: 'Aerobic Heterotroph — Cold Stress (14 °C)',
    shortLabel: 'Cold Stress (14 °C)',
    category: 'Environmental Comparison',
    organism: 'Model aquatic bacterium (e.g., Pseudomonas-like)',
    conditionSummary: 'Neutral pH 7.0 · 14 °C · Well-aerated · Same initial carbon',
    temperatureC: 14,
    ph: 7.0,
    oxygenLevel: 'High (9.8 mg/L)',
    lagEndHr: 10,
    logRate: 0.17,
    carryingCap: 8.2,
    stationaryEndHr: 40,
    declineRate: 0.015,
    s0: 10,
    n0: 5.2,
    accentColor: '#5BA8B5',
    methodologyNote:
      'Synthetic educational curve modeling slower enzymatic reaction kinetics (Arrhenius-like deceleration) at suboptimal temperature. Not experimental data.',
    scientificMeaning:
      'Lower temperature extends the lag phase and roughly halves the exponential growth slope. Although peak density is slightly lower, substrate lasts far longer and entry into decline is delayed.',
  }),
  generateLogisticGrowthDataset({
    id: 'nutrient-limited-batch',
    name: 'Oligotrophic / Nutrient-Limited Batch',
    shortLabel: 'Low Nutrient (4 g/L)',
    category: 'Environmental Comparison',
    organism: 'Model aquatic bacterium',
    conditionSummary: 'Neutral pH 7.0 · 28 °C · Well-aerated · Low carbon supply',
    temperatureC: 28,
    ph: 7.0,
    oxygenLevel: 'High (8.2 mg/L)',
    lagEndHr: 6,
    logRate: 0.27,
    carryingCap: 7.3,
    stationaryEndHr: 26,
    declineRate: 0.04,
    s0: 4,
    n0: 5.2,
    accentColor: '#A98AE8',
    methodologyNote:
      'Synthetic dataset illustrating substrate-limited carrying capacity under Monod-like resource scarcity. Not experimentally measured.',
    scientificMeaning:
      'Reduced starting substrate lowers both the exponential growth slope and the maximum sustainable population (carrying capacity). Stationary phase arrives early because resources are exhausted rapidly.',
  }),
  generateLogisticGrowthDataset({
    id: 'acidic-fermentation-curve',
    name: 'Lactic Acid Fermentation Trajectory',
    shortLabel: 'Fermentation (pH 5.0 → 3.9)',
    category: 'Fermentation Kinetics',
    organism: 'Model lactic acid bacterium (e.g., L. plantarum-like)',
    conditionSummary: 'Acidifying pH 5.0→3.9 · 30 °C · Aerotolerant · Sugar-rich',
    temperatureC: 30,
    ph: 4.5,
    oxygenLevel: 'Low / Microaerobic',
    lagEndHr: 6,
    logRate: 0.31,
    carryingCap: 8.6,
    stationaryEndHr: 30,
    declineRate: 0.025,
    s0: 15,
    n0: 5.0,
    accentColor: '#E9B872',
    methodologyNote:
      'Synthetic dataset depicting sugar drawdown and acid-tolerant population dynamics typical of closed educational fermentation models. Not experimental output.',
    scientificMeaning:
      'Rapid sugar consumption drives exponential growth while accumulating lactic acid drops the pH. Once acidic stress combines with declining sugars, the population transitions into stationary equilibrium.',
  }),
];

export function computeDatasetStats(dataset: MicrobialDataset) {
  const pops = dataset.data.map((d) => d.population);
  const subs = dataset.data.map((d) => d.substrate);
  const peakPop = Math.max(...pops);
  const peakIdx = pops.indexOf(peakPop);
  const peakTimeHr = dataset.data[peakIdx]?.timeHr ?? 0;
  const meanPop = pops.reduce((acc, v) => acc + v, 0) / pops.length;
  const finalPop = pops[pops.length - 1] ?? 0;
  const substrateConsumedPct = ((subs[0] - subs[subs.length - 1]) / Math.max(subs[0], 0.01)) * 100;

  return {
    peakPop: Number(peakPop.toFixed(2)),
    peakTimeHr,
    meanPop: Number(meanPop.toFixed(2)),
    finalPop: Number(finalPop.toFixed(2)),
    substrateConsumedPct: Number(substrateConsumedPct.toFixed(1)),
  };
}

export function datasetToCsv(dataset: MicrobialDataset): string {
  const header = [
    '# MicroVerse Synthetic Educational Dataset (Illustrative — not experimental data)',
    `# Name: ${dataset.name}`,
    `# Organism: ${dataset.organism}`,
    `# Conditions: ${dataset.conditionSummary}`,
    'time_hr,log10_population_illustrative,od600_illustrative,substrate_g_per_L,phase',
  ];
  const rows = dataset.data.map(
    (d) => `${d.timeHr},${d.population},${d.od600},${d.substrate},${d.phase}`,
  );
  return [...header, ...rows].join('\n');
}
