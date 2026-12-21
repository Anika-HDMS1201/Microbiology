import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  AreaChart,
  Area,
} from 'recharts';
import {
  Play,
  Pause,
  RotateCcw,
  FlaskConical,
  GitCompare,
  BookOpen,
  AlertCircle,
  Thermometer,
  Droplets,
  Wind,
  Sparkles,
} from 'lucide-react';
import {
  DEFAULT_SIM_PARAMS,
  MODEL_DOCUMENTATION,
  PRESET_SCENARIOS,
  runFreshwaterSimulation,
  type SimParams,
  type SimResult,
} from '../sim/freshwaterModel';
import { SimulationCanvas } from '../components/SimulationCanvas';

const STATUS_STYLE: Record<SimResult['summary']['statusTone'], string> = {
  teal: 'border-[#65DFBD]/40 bg-[#65DFBD]/12 text-[#65DFBD]',
  amber: 'border-[#E9B872]/40 bg-[#E9B872]/12 text-[#E9B872]',
  coral: 'border-[#E8828A]/40 bg-[#E8828A]/12 text-[#E8828A]',
  violet: 'border-[#A98AE8]/40 bg-[#A98AE8]/12 text-[#A98AE8]',
  aqua: 'border-[#5BA8B5]/40 bg-[#5BA8B5]/12 text-[#5BA8B5]',
};

interface ControlPanelProps {
  title: string;
  accent?: 'teal' | 'violet';
  params: SimParams;
  onChange: (next: SimParams) => void;
  onRun: () => void;
  onReset: () => void;
  compact?: boolean;
}

const EnvironmentalControls: React.FC<ControlPanelProps> = ({
  title,
  accent = 'teal',
  params,
  onChange,
  onRun,
  onReset,
  compact = false,
}) => {
  const sliderCls = accent === 'violet' ? 'mv-slider mv-slider-violet' : 'mv-slider';
  const btnCls =
    accent === 'violet'
      ? 'bg-[#A98AE8] text-[#07121C] hover:bg-[#bfa5f1]'
      : 'bg-[#65DFBD] text-[#07121C] hover:bg-[#7ee8ca]';

  return (
    <div className="mv-card rounded-2xl p-5">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-[#E7F2F2]">{title}</h3>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 text-[11px] text-[#91A9B1] hover:border-white/25 hover:text-[#E7F2F2]"
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>
      </div>

      <div className="mt-4 space-y-4 text-xs">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[#91A9B1]">
              <Sparkles className="h-3.5 w-3.5 text-[#65DFBD]" /> Nutrient Availability
            </span>
            <span className="font-mono font-semibold text-[#E7F2F2]">
              {params.nutrientSupply.toFixed(2)}×
            </span>
          </div>
          <input
            type="range"
            min={0.2}
            max={2.5}
            step={0.05}
            value={params.nutrientSupply}
            onChange={(e) => onChange({ ...params, nutrientSupply: parseFloat(e.target.value) })}
            className={`w-full ${sliderCls}`}
          />
          {!compact && (
            <div className="mt-1 flex justify-between text-[10px] text-[#91A9B1]/70">
              <span>Oligotrophic (0.2×)</span>
              <span>Eutrophic (2.5×)</span>
            </div>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[#91A9B1]">
              <Thermometer className="h-3.5 w-3.5 text-[#E9B872]" /> Water Temperature
            </span>
            <span className="font-mono font-semibold text-[#E7F2F2]">{params.temperatureC} °C</span>
          </div>
          <input
            type="range"
            min={6}
            max={36}
            step={1}
            value={params.temperatureC}
            onChange={(e) => onChange({ ...params, temperatureC: parseInt(e.target.value, 10) })}
            className="mv-slider mv-slider-amber w-full"
          />
          {!compact && (
            <div className="mt-1 flex justify-between text-[10px] text-[#91A9B1]/70">
              <span>Cool (6 °C)</span>
              <span>Warm (36 °C)</span>
            </div>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[#91A9B1]">
              <Wind className="h-3.5 w-3.5 text-[#5BA8B5]" /> Oxygen Availability
            </span>
            <span className="font-mono font-semibold text-[#E7F2F2]">
              {params.oxygenSupply.toFixed(2)}×
            </span>
          </div>
          <input
            type="range"
            min={0.2}
            max={1.8}
            step={0.05}
            value={params.oxygenSupply}
            onChange={(e) => onChange({ ...params, oxygenSupply: parseFloat(e.target.value) })}
            className="mv-slider mv-slider-aqua w-full"
          />
          {!compact && (
            <div className="mt-1 flex justify-between text-[10px] text-[#91A9B1]/70">
              <span>Hypoxic (0.2×)</span>
              <span>Well-Aerated (1.8×)</span>
            </div>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[#91A9B1]">
              <Droplets className="h-3.5 w-3.5 text-[#A98AE8]" /> Water pH
            </span>
            <span className="font-mono font-semibold text-[#E7F2F2]">{params.ph.toFixed(1)}</span>
          </div>
          <input
            type="range"
            min={4.5}
            max={9.5}
            step={0.1}
            value={params.ph}
            onChange={(e) => onChange({ ...params, ph: parseFloat(e.target.value) })}
            className="mv-slider mv-slider-violet w-full"
          />
          {!compact && (
            <div className="mt-1 flex justify-between text-[10px] text-[#91A9B1]/70">
              <span>Acidic (4.5)</span>
              <span>Neutral (7.0)</span>
              <span>Alkaline (9.5)</span>
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onRun}
        className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition ${btnCls}`}
      >
        <Play className="h-3.5 w-3.5" /> Run Simulation
      </button>
    </div>
  );
};

export const ScenarioStudioPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab: 'single' | 'compare' | 'docs' =
    searchParams.get('tab') === 'compare'
      ? 'compare'
      : searchParams.get('tab') === 'docs'
      ? 'docs'
      : 'single';

  // Single Simulation State
  const [draftParams, setDraftParams] = useState<SimParams>(DEFAULT_SIM_PARAMS);
  const [simResult, setSimResult] = useState<SimResult>(() => runFreshwaterSimulation(DEFAULT_SIM_PARAMS));
  const [playDay, setPlayDay] = useState<number>(DEFAULT_SIM_PARAMS.durationDays);
  const [isPlaying, setIsPlaying] = useState(false);

  // Parallel Comparison ("Two Worlds. Two Outcomes.")
  const [draftA, setDraftA] = useState<SimParams>(PRESET_SCENARIOS[0].params);
  const [draftB, setDraftB] = useState<SimParams>(PRESET_SCENARIOS[1].params);
  const [resA, setResA] = useState<SimResult>(() => runFreshwaterSimulation(PRESET_SCENARIOS[0].params));
  const [resB, setResB] = useState<SimResult>(() => runFreshwaterSimulation(PRESET_SCENARIOS[1].params));

  const setTab = (tab: 'single' | 'compare' | 'docs') => {
    setSearchParams(tab === 'single' ? {} : { tab });
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setPlayDay((prev) => {
        if (prev >= simResult.params.durationDays) {
          setIsPlaying(false);
          return simResult.params.durationDays;
        }
        return prev + 1;
      });
    }, 110);
    return () => window.clearInterval(timer);
  }, [isPlaying, simResult.params.durationDays]);

  const handleRunSingle = () => {
    const next = runFreshwaterSimulation(draftParams);
    setSimResult(next);
    setPlayDay(0);
    setIsPlaying(true);
  };

  const currentFrame = simResult.series[Math.min(playDay, simResult.series.length - 1)] || simResult.series[0];

  const compositionData = useMemo(
    () => [
      { name: 'Microalgae', biomass: currentFrame.algae, fill: '#65DFBD' },
      { name: 'Cyanobacteria', biomass: currentFrame.cyanobacteria, fill: '#5BA8B5' },
      { name: 'Bacteria', biomass: currentFrame.bacteria, fill: '#E9B872' },
      { name: 'Protozoa', biomass: currentFrame.protozoa, fill: '#A98AE8' },
    ],
    [currentFrame],
  );

  const comparisonSeries = useMemo(() => {
    const len = Math.min(resA.series.length, resB.series.length);
    return Array.from({ length: len }, (_, i) => ({
      day: resA.series[i].day,
      cyanoA: resA.series[i].cyanobacteria,
      cyanoB: resB.series[i].cyanobacteria,
      algaeA: resA.series[i].algae,
      algaeB: resB.series[i].algae,
      o2A: resA.series[i].oxygen,
      o2B: resB.series[i].oxygen,
      bactA: resA.series[i].bacteria,
      bactB: resB.series[i].bacteria,
    }));
  }, [resA, resB]);

  const comparisonReasons = useMemo(() => {
    const notes: string[] = [];
    const dCyano = resB.summary.finalCyano - resA.summary.finalCyano;
    const dO2 = resB.summary.finalOxygen - resA.summary.finalOxygen;
    const dProto = resB.summary.finalProtozoa - resA.summary.finalProtozoa;
    const dAlgae = resB.summary.finalAlgae - resA.summary.finalAlgae;

    notes.push(
      `Cyanobacteria shifted by ${dCyano >= 0 ? '+' : ''}${dCyano.toFixed(2)} units in Ecosystem B relative to A (${resA.summary.finalCyano.toFixed(2)} → ${resB.summary.finalCyano.toFixed(2)}).`,
    );
    notes.push(
      `Dissolved oxygen ended at ${resB.summary.finalOxygen.toFixed(1)} mg/L in Ecosystem B versus ${resA.summary.finalOxygen.toFixed(1)} mg/L in A (${dO2 >= 0 ? '+' : ''}${dO2.toFixed(1)} mg/L).`,
    );
    if (Math.abs(dAlgae) > 0.25) {
      notes.push(
        `Green microalgae changed by ${dAlgae >= 0 ? '+' : ''}${dAlgae.toFixed(2)} units, reflecting altered temperature/pH fit and light competition.`,
      );
    }
    if (Math.abs(dProto) > 0.15) {
      notes.push(
        `Ciliate grazers (protozoa) shifted by ${dProto >= 0 ? '+' : ''}${dProto.toFixed(2)} units, changing top-down control of bacterial biomass.`,
      );
    }
    return notes;
  }, [resA, resB]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#65DFBD]">
            Freshwater Simulation Engine · RK4 ODE Model
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
            Scenario Studio
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#91A9B1] sm:text-base">
            Manipulate environmental drivers inside a documented educational freshwater ecosystem model, observe real-time population dynamics, or compare two worlds side by side.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex flex-wrap gap-1 rounded-full border border-white/12 bg-[#101F2A] p-1">
          <button
            type="button"
            onClick={() => setTab('single')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition ${
              activeTab === 'single' ? 'bg-[#65DFBD] text-[#07121C]' : 'text-[#91A9B1] hover:text-[#E7F2F2]'
            }`}
          >
            <FlaskConical className="h-3.5 w-3.5" /> Single Simulation
          </button>
          <button
            type="button"
            onClick={() => setTab('compare')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition ${
              activeTab === 'compare' ? 'bg-[#A98AE8] text-[#07121C]' : 'text-[#91A9B1] hover:text-[#E7F2F2]'
            }`}
          >
            <GitCompare className="h-3.5 w-3.5" /> Two Worlds. Two Outcomes.
          </button>
          <button
            type="button"
            onClick={() => setTab('docs')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition ${
              activeTab === 'docs' ? 'bg-[#5BA8B5] text-[#07121C]' : 'text-[#91A9B1] hover:text-[#E7F2F2]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" /> Model Equations &amp; Assumptions
          </button>
        </div>
      </div>

      {/* Transparency Banner */}
      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E9B872]/25 bg-[#E9B872]/8 px-4 py-3 text-xs text-[#E9B872]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <strong>Educational Simulation — Not an Experimental Prediction:</strong> Outputs below are computed in real time by a simplified, deterministic coupled Monod–Lotka–Volterra ODE system using illustrative parameters. See the{' '}
          <button type="button" onClick={() => setTab('docs')} className="underline hover:text-[#E7F2F2]">
            Model Equations &amp; Assumptions
          </button>{' '}
          tab for full mathematical documentation and limitations.
        </div>
      </div>

      {/* TAB 1: SINGLE SIMULATION */}
      {activeTab === 'single' && (
        <div className="mt-8 space-y-6">
          {/* Quick Presets */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {PRESET_SCENARIOS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setDraftParams(preset.params);
                  const next = runFreshwaterSimulation(preset.params);
                  setSimResult(next);
                  setPlayDay(preset.params.durationDays);
                  setIsPlaying(false);
                }}
                className="rounded-xl border border-white/10 bg-[#101F2A]/75 p-3 text-left transition hover:border-[#65DFBD]/45"
              >
                <div className="text-xs font-semibold text-[#E7F2F2]">{preset.name}</div>
                <div className="mt-0.5 text-[11px] text-[#91A9B1]">{preset.description}</div>
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Controls */}
            <div className="space-y-4 lg:col-span-4">
              <EnvironmentalControls
                title="Environmental Controls"
                params={draftParams}
                onChange={setDraftParams}
                onRun={handleRunSingle}
                onReset={() => {
                  setDraftParams(DEFAULT_SIM_PARAMS);
                  const next = runFreshwaterSimulation(DEFAULT_SIM_PARAMS);
                  setSimResult(next);
                  setPlayDay(DEFAULT_SIM_PARAMS.durationDays);
                  setIsPlaying(false);
                }}
              />

              {/* Ecological Summary Card */}
              <div className="mv-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#91A9B1]">
                    Outcome Classification
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${STATUS_STYLE[simResult.summary.statusTone]}`}
                  >
                    {simResult.summary.ecologicalStatus}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-white/6 bg-[#07121C]/70 p-2.5">
                    <div className="text-[10px] text-[#91A9B1]">Dominant Guild</div>
                    <div className="mt-0.5 font-semibold text-[#E7F2F2]">
                      {simResult.summary.dominantGroup}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/6 bg-[#07121C]/70 p-2.5">
                    <div className="text-[10px] text-[#91A9B1]">Diversity (Shannon H&apos;)</div>
                    <div className="mt-0.5 font-mono font-semibold text-[#65DFBD]">
                      {simResult.summary.shannonIndex.toFixed(2)}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/6 bg-[#07121C]/70 p-2.5">
                    <div className="text-[10px] text-[#91A9B1]">Min Dissolved O₂</div>
                    <div className="mt-0.5 font-mono font-semibold text-[#5BA8B5]">
                      {simResult.summary.minOxygen.toFixed(1)} mg/L
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/6 bg-[#07121C]/70 p-2.5">
                    <div className="text-[10px] text-[#91A9B1]">Final Nutrients</div>
                    <div className="mt-0.5 font-mono font-semibold text-[#E9B872]">
                      {simResult.summary.finalNutrients.toFixed(2)} mg/L
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2 border-t border-white/8 pt-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#65DFBD]">
                    Scientific Interpretation
                  </div>
                  {simResult.summary.explanation.map((line, i) => (
                    <p key={i} className="text-xs leading-relaxed text-[#91A9B1]">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Visuals & Graphs */}
            <div className="space-y-6 lg:col-span-8">
              {/* Live Animated Tank + Playback Scrubber */}
              <div className="mv-card rounded-2xl p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-[#E7F2F2]">
                      Animated Ecosystem Snapshot (Conceptual)
                    </h3>
                    <p className="text-[11px] text-[#91A9B1]">
                      Particle densities reflect modeled microbial biomass on Day {currentFrame.day}.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (playDay >= simResult.params.durationDays) setPlayDay(0);
                        setIsPlaying((v) => !v);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#65DFBD]/40 bg-[#65DFBD]/12 px-3 py-1 text-xs font-medium text-[#65DFBD]"
                    >
                      {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      {isPlaying ? 'Pause' : 'Play Timeline'}
                    </button>
                  </div>
                </div>

                <SimulationCanvas state={currentFrame} label="MODELLED POND" />

                <div className="mt-3 flex items-center gap-3 text-xs">
                  <span className="font-mono text-[#91A9B1]">Day 0</span>
                  <input
                    type="range"
                    min={0}
                    max={simResult.params.durationDays}
                    value={playDay}
                    onChange={(e) => {
                      setIsPlaying(false);
                      setPlayDay(parseInt(e.target.value, 10));
                    }}
                    className="mv-slider flex-1"
                  />
                  <span className="font-mono text-[#65DFBD]">Day {playDay}</span>
                </div>
              </div>

              {/* Population Dynamics Graph */}
              <div className="mv-card rounded-2xl p-5">
                <h3 className="text-sm font-semibold text-[#E7F2F2]">
                  Simulated Microbial Population Dynamics (Relative Biomass)
                </h3>
                <div className="mt-4 h-[270px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={simResult.series}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(145,169,177,0.12)" />
                      <XAxis dataKey="day" stroke="#91A9B1" fontSize={11} unit="d" />
                      <YAxis stroke="#91A9B1" fontSize={11} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0A1722',
                          borderColor: 'rgba(101,223,189,0.35)',
                          borderRadius: '12px',
                          fontSize: '12px',
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '11px' }} />
                      <Line type="monotone" dataKey="algae" name="Green Microalgae" stroke="#65DFBD" strokeWidth={2.2} dot={false} />
                      <Line type="monotone" dataKey="cyanobacteria" name="Cyanobacteria" stroke="#5BA8B5" strokeWidth={2.2} dot={false} />
                      <Line type="monotone" dataKey="bacteria" name="Heterotrophic Bacteria" stroke="#E9B872" strokeWidth={2.2} dot={false} />
                      <Line type="monotone" dataKey="protozoa" name="Ciliate Protozoa" stroke="#A98AE8" strokeWidth={2.2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Bottom Dual Charts: Composition + Resources */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="mv-card rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-[#E7F2F2]">
                    Community Composition (Day {currentFrame.day})
                  </h3>
                  <div className="mt-4 h-[220px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={compositionData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(145,169,177,0.1)" />
                        <XAxis dataKey="name" stroke="#91A9B1" fontSize={10} />
                        <YAxis stroke="#91A9B1" fontSize={11} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0A1722',
                            borderColor: 'rgba(255,255,255,0.15)',
                            borderRadius: '12px',
                            fontSize: '12px',
                          }}
                        />
                        <Bar dataKey="biomass" name="Relative Biomass" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="mv-card rounded-2xl p-5">
                  <h3 className="text-sm font-semibold text-[#E7F2F2]">
                    Dissolved Oxygen &amp; Resource Pool
                  </h3>
                  <div className="mt-4 h-[220px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={simResult.series}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(145,169,177,0.1)" />
                        <XAxis dataKey="day" stroke="#91A9B1" fontSize={11} unit="d" />
                        <YAxis stroke="#91A9B1" fontSize={11} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#0A1722',
                            borderColor: 'rgba(91,168,181,0.4)',
                            borderRadius: '12px',
                            fontSize: '12px',
                          }}
                        />
                        <Legend wrapperStyle={{ fontSize: '11px' }} />
                        <Area type="monotone" dataKey="oxygen" name="Dissolved O₂ (mg/L)" stroke="#5BA8B5" fill="rgba(91,168,181,0.18)" strokeWidth={2} />
                        <Area type="monotone" dataKey="nutrients" name="Nutrients N+P" stroke="#65DFBD" fill="rgba(101,223,189,0.14)" strokeWidth={2} />
                        <Area type="monotone" dataKey="detritus" name="Organic Detritus" stroke="#E9B872" fill="rgba(233,184,114,0.12)" strokeWidth={1.8} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TWO WORLDS. TWO OUTCOMES. */}
      {activeTab === 'compare' && (
        <div className="mt-8 space-y-6">
          <div className="rounded-2xl border border-[#A98AE8]/25 bg-gradient-to-r from-[#102331] to-[#1A1B2E] p-5">
            <h2 className="text-xl font-bold text-[#E7F2F2]">Two Worlds. Two Outcomes.</h2>
            <p className="mt-1 text-xs text-[#91A9B1]">
              Configure Ecosystem A (baseline) and Ecosystem B (modified) independently to compare trajectories, oxygen balance, and ecological shifts side by side.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Ecosystem A */}
            <div className="space-y-4">
              <EnvironmentalControls
                title="Ecosystem A — Baseline World"
                accent="teal"
                params={draftA}
                onChange={setDraftA}
                onRun={() => setResA(runFreshwaterSimulation(draftA))}
                onReset={() => {
                  setDraftA(PRESET_SCENARIOS[0].params);
                  setResA(runFreshwaterSimulation(PRESET_SCENARIOS[0].params));
                }}
                compact
              />
              <SimulationCanvas state={resA.series[resA.series.length - 1]} label="WORLD A · FINAL" compact />
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl border border-white/8 bg-[#101F2A] p-2.5">
                  <div className="text-[10px] text-[#91A9B1]">Status</div>
                  <div className="mt-0.5 font-semibold text-[#65DFBD]">{resA.summary.ecologicalStatus}</div>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#101F2A] p-2.5">
                  <div className="text-[10px] text-[#91A9B1]">Final O₂</div>
                  <div className="mt-0.5 font-mono font-semibold text-[#E7F2F2]">{resA.summary.finalOxygen.toFixed(1)} mg/L</div>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#101F2A] p-2.5">
                  <div className="text-[10px] text-[#91A9B1]">Shannon H&apos;</div>
                  <div className="mt-0.5 font-mono font-semibold text-[#E7F2F2]">{resA.summary.shannonIndex.toFixed(2)}</div>
                </div>
              </div>
            </div>

            {/* Ecosystem B */}
            <div className="space-y-4">
              <EnvironmentalControls
                title="Ecosystem B — Modified World"
                accent="violet"
                params={draftB}
                onChange={setDraftB}
                onRun={() => setResB(runFreshwaterSimulation(draftB))}
                onReset={() => {
                  setDraftB(PRESET_SCENARIOS[1].params);
                  setResB(runFreshwaterSimulation(PRESET_SCENARIOS[1].params));
                }}
                compact
              />
              <SimulationCanvas state={resB.series[resB.series.length - 1]} label="WORLD B · FINAL" compact />
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-xl border border-white/8 bg-[#101F2A] p-2.5">
                  <div className="text-[10px] text-[#91A9B1]">Status</div>
                  <div className="mt-0.5 font-semibold text-[#A98AE8]">{resB.summary.ecologicalStatus}</div>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#101F2A] p-2.5">
                  <div className="text-[10px] text-[#91A9B1]">Final O₂</div>
                  <div className="mt-0.5 font-mono font-semibold text-[#E7F2F2]">{resB.summary.finalOxygen.toFixed(1)} mg/L</div>
                </div>
                <div className="rounded-xl border border-white/8 bg-[#101F2A] p-2.5">
                  <div className="text-[10px] text-[#91A9B1]">Shannon H&apos;</div>
                  <div className="mt-0.5 font-mono font-semibold text-[#E7F2F2]">{resB.summary.shannonIndex.toFixed(2)}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparative Graphs */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="mv-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-[#E7F2F2]">
                Cyanobacteria &amp; Green Algae Comparison (World A vs B)
              </h3>
              <div className="mt-4 h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={comparisonSeries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(145,169,177,0.12)" />
                    <XAxis dataKey="day" stroke="#91A9B1" fontSize={11} unit="d" />
                    <YAxis stroke="#91A9B1" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#0A1722', borderColor: 'rgba(169,138,232,0.4)', borderRadius: '12px', fontSize: '12px' }} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Line type="monotone" dataKey="algaeA" name="Algae (A)" stroke="#65DFBD" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="algaeB" name="Algae (B)" stroke="#65DFBD" strokeDasharray="5 4" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="cyanoA" name="Cyanobacteria (A)" stroke="#A98AE8" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="cyanoB" name="Cyanobacteria (B)" stroke="#E9B872" strokeWidth={2.2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mv-card rounded-2xl p-5">
              <h3 className="text-sm font-semibold text-[#E7F2F2]">
                Dissolved Oxygen Comparison (mg/L)
              </h3>
              <div className="mt-4 h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={comparisonSeries}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(145,169,177,0.12)" />
                    <XAxis dataKey="day" stroke="#91A9B1" fontSize={11} unit="d" />
                    <YAxis stroke="#91A9B1" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#0A1722', borderColor: 'rgba(91,168,181,0.4)', borderRadius: '12px', fontSize: '12px' }} />
                    <Legend wrapperStyle={{ fontSize: '11px' }} />
                    <Line type="monotone" dataKey="o2A" name="World A Dissolved O₂" stroke="#65DFBD" strokeWidth={2.4} dot={false} />
                    <Line type="monotone" dataKey="o2B" name="World B Dissolved O₂" stroke="#E8828A" strokeWidth={2.4} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="mv-card rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-[#65DFBD]">Why Do the Two Modelled Outcomes Differ?</h3>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {comparisonReasons.map((note, idx) => (
                <li key={idx} className="rounded-xl border border-white/8 bg-[#07121C]/70 p-3.5 text-xs leading-relaxed text-[#91A9B1]">
                  {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* TAB 3: MODEL DOCUMENTATION */}
      {activeTab === 'docs' && (
        <div className="mt-8 space-y-6">
          <div className="mv-card rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#E7F2F2]">{MODEL_DOCUMENTATION.title}</h2>
            <p className="mt-2 text-sm text-[#91A9B1]">
              Integrated using fixed-step 4th-order Runge–Kutta (dt = 0.2 simulated days). Every variable, equation, and simplifying assumption is intentionally exposed for scientific inspection.
            </p>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#65DFBD]">
                Differential Equations
              </h3>
              <div className="mt-3 space-y-2 rounded-2xl border border-white/10 bg-[#07121C] p-4 font-mono text-xs text-[#E7F2F2]">
                {MODEL_DOCUMENTATION.equations.map((eq, i) => (
                  <div key={i} className="overflow-x-auto whitespace-nowrap py-1 text-[#65DFBD]/95">
                    {eq}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5BA8B5]">
                  Key Assumptions
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#91A9B1]">
                  {MODEL_DOCUMENTATION.assumptions.map((a, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5BA8B5]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E8828A]">
                  Model Limitations
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#91A9B1]">
                  {MODEL_DOCUMENTATION.limitations.map((l, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E8828A]" />
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#A98AE8]">
                Illustrative Parameters &amp; Conceptual Basis
              </h3>
              <div className="mt-3 overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#07121C] text-[11px] uppercase tracking-wider text-[#91A9B1]">
                    <tr>
                      <th className="px-4 py-3">Symbol</th>
                      <th className="px-4 py-3">Meaning</th>
                      <th className="px-4 py-3">Value</th>
                      <th className="px-4 py-3">Basis</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/8 text-[#E7F2F2]">
                    {MODEL_DOCUMENTATION.parameters.map((param) => (
                      <tr key={param.symbol} className="bg-[#101F2A]/40">
                        <td className="px-4 py-3 font-mono text-[#65DFBD]">{param.symbol}</td>
                        <td className="px-4 py-3 text-[#91A9B1]">{param.meaning}</td>
                        <td className="px-4 py-3 font-mono">{param.value}</td>
                        <td className="px-4 py-3 text-[#91A9B1]">{param.basis}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
