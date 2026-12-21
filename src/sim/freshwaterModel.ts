/**
 * MICROVERSE — Educational Freshwater Microbial Ecosystem Model (v1.0)
 *
 * Scientific Transparency Notice:
 * This is a simplified, deterministic, educational ODE system integrated with
 * 4th-order Runge-Kutta (RK4). It uses clearly labelled illustrative parameters
 * to demonstrate qualitative ecological mechanisms (Monod nutrient limitation,
 * cardinal temperature/pH response curves, oxygen coupling, and predator-prey
 * feedback). Its outputs are NOT experimentally calibrated forecasts for any
 * specific lake or river.
 */

export interface SimParams {
  nutrientSupply: number; // 0.2 to 2.5 (relative external loading multiplier)
  temperatureC: number;   // 6 to 36 °C
  oxygenSupply: number;   // 0.2 to 2.0 (relative surface aeration / baseline O2 index)
  ph: number;             // 4.5 to 9.5
  durationDays: number;   // 20 to 60 days
}

export interface SimState {
  day: number;
  algae: number;        // Green microalgae (Chlamydomonas-like, relative biomass)
  cyanobacteria: number;// Buoyant bloom-forming cyanobacteria (Microcystis-like)
  bacteria: number;     // Aerobic heterotrophic bacteria (Pseudomonas-like)
  protozoa: number;     // Bacterivorous ciliates (Paramecium-like)
  nutrients: number;    // Dissolved inorganic N+P pool (mg/L illustrative)
  detritus: number;     // Dissolved/particulate organic matter (mg/L illustrative)
  oxygen: number;       // Dissolved oxygen (mg/L, capped by temperature solubility)
}

export interface SimResult {
  params: SimParams;
  series: SimState[];
  summary: {
    finalAlgae: number;
    finalCyano: number;
    finalBacteria: number;
    finalProtozoa: number;
    minOxygen: number;
    finalOxygen: number;
    finalNutrients: number;
    dominantGroup: string;
    shannonIndex: number;
    ecologicalStatus: 'Balanced' | 'Eutrophic / Bloom Risk' | 'Hypoxic Stress' | 'Thermal/Acid Stress' | 'Oligotrophic';
    statusTone: 'teal' | 'amber' | 'coral' | 'violet' | 'aqua';
    explanation: string[];
  };
}

export const DEFAULT_SIM_PARAMS: SimParams = {
  nutrientSupply: 1.0,
  temperatureC: 21,
  oxygenSupply: 1.15,
  ph: 7.2,
  durationDays: 40,
};

export const PRESET_SCENARIOS: {
  id: string;
  name: string;
  description: string;
  params: SimParams;
}[] = [
  {
    id: 'balanced',
    name: 'Balanced Temperate Pond',
    description: 'Moderate nutrients, 21 °C, well-aerated, near-neutral pH.',
    params: { nutrientSupply: 1.0, temperatureC: 21, oxygenSupply: 1.15, ph: 7.2, durationDays: 40 },
  },
  {
    id: 'eutrophic-warm',
    name: 'Warm Eutrophic Runoff',
    description: 'Elevated nutrient loading at 29 °C and slightly alkaline pH 8.3.',
    params: { nutrientSupply: 2.2, temperatureC: 29, oxygenSupply: 0.75, ph: 8.3, durationDays: 40 },
  },
  {
    id: 'low-oxygen',
    name: 'Stagnant Low-Oxygen Water',
    description: 'Reduced surface aeration limiting aerobic grazers and heterotrophs.',
    params: { nutrientSupply: 1.4, temperatureC: 24, oxygenSupply: 0.35, ph: 6.8, durationDays: 40 },
  },
  {
    id: 'acidic-cold',
    name: 'Cool Acidic Stream',
    description: 'Low temperature (11 °C), pH 5.4, low nutrient availability.',
    params: { nutrientSupply: 0.55, temperatureC: 11, oxygenSupply: 1.3, ph: 5.4, durationDays: 40 },
  },
];

export const MODEL_DOCUMENTATION = {
  title: 'Coupled Monod–Lotka–Volterra Freshwater Microbial Loop (Illustrative Educational Model)',
  equations: [
    'dA/dt = (μ_A · f_T(T) · f_pH(pH) · N/(K_NA + N) · lightShade − m_A − g_A·P) · A',
    'dC/dt = (μ_C · f_TC(T) · f_pHC(pH) · N/(K_NC + N) · lightShadeC − m_C) · C',
    'dB/dt = (μ_B · f_TB(T) · f_pHB(pH) · D/(K_D + D) · O₂/(K_OB + O₂) − m_B − g_B·P) · B',
    'dP/dt = (Y_P · (g_B·B + g_A·A) · O₂/(K_OP + O₂) − m_P) · P',
    'dN/dt = S_in − u_A·growth_A − u_C·growth_C + r_N·m_B·B + r_P·m_P·P − d_flush·(N − 0.25·S_in)',
    'dD/dt = 0.28·m_A·A + 0.38·m_C·C + 0.14·(A+C) − y_D·growth_B − d_det·D',
    'dO₂/dt = k_reaer · (O₂_sat(T) · S_O₂ − O₂) + p_O2·(growth_A + growth_C) − resp_B·B − resp_D·D',
  ],
  assumptions: [
    'Well-mixed, single-box conceptual volume (no vertical stratification or spatial patchiness).',
    'Constant external environmental forcing (temperature, pH, nutrient loading, and aeration) during a run.',
    'Functional guilds represent idealized averages (e.g., green microalgae vs. buoyant cyanobacteria), not strain-specific kinetics.',
    'Dissolved oxygen saturation decreases realistically with rising water temperature (~11.5 mg/L near 8 °C to ~7.0 mg/L near 34 °C).',
    'All rate constants are illustrative educational values scaled to yield qualitative ecological dynamics over 20–60 simulated days.',
  ],
  limitations: [
    'Does NOT include viral lysis (bacteriophages), filamentous fungi/oomycetes, sediment biogeochemistry, or diurnal day/night light cycles.',
    'Does NOT predict cyanotoxin production or real-world drinking water safety.',
    'Outputs MUST be interpreted as conceptual "what-if" teaching simulations, never as experimentally validated field forecasts.',
  ],
  parameters: [
    { symbol: 'μ_A / μ_C', meaning: 'Max specific growth rate (algae / cyanobacteria)', value: '0.58 / 0.52 day⁻¹', basis: 'Illustrative phytoplankton scale' },
    { symbol: 'μ_B', meaning: 'Max specific growth rate (heterotrophic bacteria)', value: '0.92 day⁻¹', basis: 'Faster turnover than eukaryotes' },
    { symbol: 'K_NA / K_NC', meaning: 'Nutrient half-saturation (algae / cyanobacteria)', value: '0.32 / 0.52 mg/L', basis: 'Monod resource kinetics' },
    { symbol: 'T_opt (A / C)', meaning: 'Thermal optimum (green algae / cyanobacteria)', value: '21 °C / 29 °C', basis: 'Warm-water advantage of cyanobacteria' },
    { symbol: 'pH_opt (A / C)', meaning: 'pH optimum (green algae / cyanobacteria)', value: '7.1 / 8.2', basis: 'Alkaline bloom tolerance shift' },
    { symbol: 'K_OB / K_OP', meaning: 'Oxygen half-saturation (bacteria / ciliates)', value: '1.1 / 2.1 mg/L', basis: 'Ciliates more hypoxia-sensitive' },
  ],
};

/** Symmetric Gaussian-like cardinal response in [0.05, 1] */
function cardinalResponse(value: number, opt: number, sigma: number): number {
  const z = (value - opt) / sigma;
  return Math.max(0.05, Math.exp(-0.5 * z * z));
}

/** Approximate freshwater dissolved oxygen saturation (mg/L) vs temperature (°C) */
function oxygenSaturation(tempC: number): number {
  return Math.max(5.5, 14.62 - 0.389 * tempC + 0.00696 * tempC * tempC - 0.000048 * tempC * tempC * tempC);
}

function monod(substrate: number, kHalf: number): number {
  return Math.max(0, substrate) / (Math.max(0, substrate) + kHalf);
}

function derivatives(s: SimState, p: SimParams): SimState {
  const A = Math.max(0.001, s.algae);
  const C = Math.max(0.001, s.cyanobacteria);
  const B = Math.max(0.001, s.bacteria);
  const P = Math.max(0.001, s.protozoa);
  const N = Math.max(0.0, s.nutrients);
  const D = Math.max(0.0, s.detritus);
  const O2 = Math.max(0.0, s.oxygen);

  // Environmental response modifiers
  const fTA = cardinalResponse(p.temperatureC, 21, 7.2);
  const fTC = cardinalResponse(p.temperatureC, 29, 7.0);
  const fTB = cardinalResponse(p.temperatureC, 25, 9.0);
  const fTP = cardinalResponse(p.temperatureC, 23, 7.5);

  const fPhA = cardinalResponse(p.ph, 7.1, 1.45);
  const fPhC = cardinalResponse(p.ph, 8.2, 1.35);
  const fPhB = cardinalResponse(p.ph, 7.0, 1.65);
  const fPhP = cardinalResponse(p.ph, 7.1, 1.3);

  // Buoyant cyanobacteria self-shade lower-layer green microalgae
  const totalPhoto = A + C;
  const shadeA = 1 / (1 + 0.11 * A + 0.28 * C);
  const shadeC = 1 / (1 + 0.06 * A + 0.12 * C);

  // Growth rates
  const muA = 0.58;
  const muC = 0.52;
  const muB = 0.92;

  const gRateA = muA * fTA * fPhA * monod(N, 0.32) * shadeA * A;
  const gRateC = muC * fTC * fPhC * monod(N, 0.52) * shadeC * C;
  const gRateB = muB * fTB * fPhB * monod(D, 0.65) * monod(O2, 1.1) * B;

  // Grazing rates (Type I/II functional response)
  const preyFactor = 1 / (1 + 0.08 * (B + A));
  const grazeB = 0.24 * fTP * fPhP * monod(O2, 2.1) * preyFactor * B * P;
  const grazeA = 0.12 * fTP * fPhP * monod(O2, 2.1) * preyFactor * A * P;

  // Natural mortality / respiration losses
  const mA = 0.085 * A;
  const mC = 0.078 * C + (p.temperatureC < 16 ? 0.05 * C : 0);
  const mB = 0.13 * B + (O2 < 1.0 ? 0.09 * B : 0);
  const mP = 0.14 * P + (O2 < 1.8 ? 0.18 * P : 0);

  // Nutrient dynamics
  const extLoad = 0.26 * p.nutrientSupply;
  const dN = extLoad - 0.31 * gRateA - 0.34 * gRateC + 0.18 * mB + 0.24 * mP - 0.16 * (N - 0.45 * p.nutrientSupply);

  // Organic detritus pool (from exudates and senescing biomass)
  const exudates = 0.08 * gRateA + 0.09 * gRateC;
  const dD = 0.32 * p.nutrientSupply + exudates + 0.42 * mA + 0.55 * mC + 0.15 * mB - 0.46 * gRateB - 0.12 * D;

  // Smooth carrying-capacity self-limitation to keep biomass realistic & bounded
  const photoSoftCap = totalPhoto > 6.5 ? 0.38 * (totalPhoto - 6.5) : 0;
  const bactSoftCap = B > 6.0 ? 0.35 * (B - 6.0) : 0;

  // Oxygen dynamics
  const o2Target = Math.min(13.0, oxygenSaturation(p.temperatureC) * p.oxygenSupply);
  const reaeration = 0.42 * (o2Target - O2);
  const photoO2 = 0.42 * (gRateA + gRateC);
  const respO2 = 0.52 * gRateB + 0.2 * B + 0.32 * mC + 0.22 * P + 0.18 * D;
  const dO2 = reaeration + photoO2 - respO2;

  return {
    day: 1,
    algae: gRateA - mA - grazeA - photoSoftCap * (A / Math.max(totalPhoto, 1)),
    cyanobacteria: gRateC - mC - photoSoftCap * (C / Math.max(totalPhoto, 1)),
    bacteria: gRateB - mB - grazeB - bactSoftCap,
    protozoa: 0.46 * (grazeB + grazeA) - mP,
    nutrients: dN,
    detritus: dD,
    oxygen: dO2,
  };
}

function addState(a: SimState, b: SimState, scale: number): SimState {
  return {
    day: a.day + b.day * scale,
    algae: Math.max(0.01, a.algae + b.algae * scale),
    cyanobacteria: Math.max(0.01, a.cyanobacteria + b.cyanobacteria * scale),
    bacteria: Math.max(0.01, a.bacteria + b.bacteria * scale),
    protozoa: Math.max(0.01, a.protozoa + b.protozoa * scale),
    nutrients: Math.max(0.01, a.nutrients + b.nutrients * scale),
    detritus: Math.max(0.01, a.detritus + b.detritus * scale),
    oxygen: Math.min(14.0, Math.max(0.05, a.oxygen + b.oxygen * scale)),
  };
}

function round(val: number, digits = 2): number {
  const f = Math.pow(10, digits);
  return Math.round(val * f) / f;
}

export function runFreshwaterSimulation(params: SimParams): SimResult {
  const dt = 0.2;
  const steps = Math.round(params.durationDays / dt);
  const sampleEvery = Math.round(1 / dt); // record 1 point per simulated day

  let state: SimState = {
    day: 0,
    algae: 1.4,
    cyanobacteria: 0.45,
    bacteria: 1.8,
    protozoa: 0.65,
    nutrients: 0.8 + 0.65 * params.nutrientSupply,
    detritus: 1.2 + 0.35 * params.nutrientSupply,
    oxygen: Math.min(12.5, Math.max(1.5, oxygenSaturation(params.temperatureC) * params.oxygenSupply)),
  };

  const series: SimState[] = [
    {
      day: 0,
      algae: round(state.algae),
      cyanobacteria: round(state.cyanobacteria),
      bacteria: round(state.bacteria),
      protozoa: round(state.protozoa),
      nutrients: round(state.nutrients),
      detritus: round(state.detritus),
      oxygen: round(state.oxygen),
    },
  ];

  for (let i = 1; i <= steps; i++) {
    const k1 = derivatives(state, params);
    const k2 = derivatives(addState(state, k1, dt * 0.5), params);
    const k3 = derivatives(addState(state, k2, dt * 0.5), params);
    const k4 = derivatives(addState(state, k3, dt), params);

    const combined: SimState = {
      day: 1,
      algae: (k1.algae + 2 * k2.algae + 2 * k3.algae + k4.algae) / 6,
      cyanobacteria: (k1.cyanobacteria + 2 * k2.cyanobacteria + 2 * k3.cyanobacteria + k4.cyanobacteria) / 6,
      bacteria: (k1.bacteria + 2 * k2.bacteria + 2 * k3.bacteria + k4.bacteria) / 6,
      protozoa: (k1.protozoa + 2 * k2.protozoa + 2 * k3.protozoa + k4.protozoa) / 6,
      nutrients: (k1.nutrients + 2 * k2.nutrients + 2 * k3.nutrients + k4.nutrients) / 6,
      detritus: (k1.detritus + 2 * k2.detritus + 2 * k3.detritus + k4.detritus) / 6,
      oxygen: (k1.oxygen + 2 * k2.oxygen + 2 * k3.oxygen + k4.oxygen) / 6,
    };

    state = addState(state, combined, dt);

    if (i % sampleEvery === 0) {
      series.push({
        day: Math.round(state.day),
        algae: round(state.algae),
        cyanobacteria: round(state.cyanobacteria),
        bacteria: round(state.bacteria),
        protozoa: round(state.protozoa),
        nutrients: round(state.nutrients),
        detritus: round(state.detritus),
        oxygen: round(state.oxygen),
      });
    }
  }

  const last = series[series.length - 1];
  const minOxygen = Math.min(...series.map((d) => d.oxygen));

  const bioVals = [
    { name: 'Green Microalgae', v: last.algae },
    { name: 'Cyanobacteria', v: last.cyanobacteria },
    { name: 'Heterotrophic Bacteria', v: last.bacteria },
    { name: 'Ciliate Protozoa', v: last.protozoa },
  ];
  const totalBio = bioVals.reduce((acc, b) => acc + b.v, 0);
  const shannon = bioVals.reduce((acc, b) => {
    const prop = b.v / Math.max(totalBio, 0.001);
    return prop > 0 ? acc - prop * Math.log(prop) : acc;
  }, 0);
  const dominantGroup = bioVals.slice().sort((a, b) => b.v - a.v)[0].name;

  let ecologicalStatus: SimResult['summary']['ecologicalStatus'] = 'Balanced';
  let statusTone: SimResult['summary']['statusTone'] = 'teal';
  if (last.oxygen < 3.0 || minOxygen < 2.2) {
    ecologicalStatus = 'Hypoxic Stress';
    statusTone = 'coral';
  } else if (last.cyanobacteria > last.algae * 1.15 && last.cyanobacteria > 1.8) {
    ecologicalStatus = 'Eutrophic / Bloom Risk';
    statusTone = 'amber';
  } else if (params.ph < 5.8 || params.ph > 8.8 || params.temperatureC < 12 || params.temperatureC > 32) {
    ecologicalStatus = 'Thermal/Acid Stress';
    statusTone = 'violet';
  } else if (params.nutrientSupply < 0.65) {
    ecologicalStatus = 'Oligotrophic';
    statusTone = 'aqua';
  }

  const explanation: string[] = [];
  if (last.cyanobacteria > last.algae * 1.15 && last.cyanobacteria > 1.8) {
    explanation.push(
      'Elevated nutrient supply combined with warmer water shifts the competitive balance toward buoyant cyanobacteria, which shade out green microalgae.',
    );
  } else if (last.protozoa < 0.2 && last.oxygen < 3.5) {
    explanation.push(
      'Hypoxic conditions suppress aerobic ciliate grazers, releasing phytoplankton and heterotrophic bacteria from top-down grazing pressure.',
    );
  } else if (params.nutrientSupply < 0.7) {
    explanation.push(
      'Low external nutrient loading keeps both phototroph pools modest, maintaining clearer water and relatively high dissolved oxygen.',
    );
  } else {
    explanation.push(
      'Moderate nutrient availability allows green microalgae and heterotrophic bacteria to coexist alongside ciliate grazers.',
    );
  }

  if (last.oxygen < 3.5) {
    explanation.push(
      `Dissolved oxygen drops to ${last.oxygen.toFixed(1)} mg/L (min ${minOxygen.toFixed(1)} mg/L), indicating hypoxic stress across strictly aerobic guilds.`,
    );
  } else {
    explanation.push(
      `Oxygen remains supportive (${last.oxygen.toFixed(1)} mg/L), sustaining the microbial loop from bacterial decomposition to ciliate grazing.`,
    );
  }

  if (params.ph < 6.0) {
    explanation.push(
      'Acidic pH moves all modeled guilds away from their optima, reducing net community biomass and slowing nutrient turnover.',
    );
  } else if (params.ph > 8.0) {
    explanation.push(
      'Slightly alkaline pH favors bloom-forming cyanobacteria over green microalgae under the model’s pH response curves.',
    );
  }

  return {
    params,
    series,
    summary: {
      finalAlgae: last.algae,
      finalCyano: last.cyanobacteria,
      finalBacteria: last.bacteria,
      finalProtozoa: last.protozoa,
      minOxygen: round(minOxygen),
      finalOxygen: last.oxygen,
      finalNutrients: last.nutrients,
      dominantGroup,
      shannonIndex: round(shannon, 2),
      ecologicalStatus,
      statusTone,
      explanation,
    },
  };
}
