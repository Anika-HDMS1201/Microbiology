import React, { useEffect, useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
} from 'recharts';
import { Play, Pause, RotateCcw } from 'lucide-react';
import {
  DEFAULT_SIM_PARAMS,
  MODEL_DOCUMENTATION,
  PRESET_SCENARIOS,
  runFreshwaterSimulation,
  type SimParams,
  type SimResult,
} from '../sim/freshwaterModel';
import { useApp } from '../context/AppContext';
import { SimulationCanvas } from '../components/SimulationCanvas';
import { DepthToggle } from '../components/DepthToggle';

type StudioTab = 'single' | 'compare' | 'model';

const STATUS_STYLE: Record<SimResult['summary']['statusTone'], string> = {
  teal: 'text-[#5CE6C6]',
  amber: 'text-[#F2C572]',
  coral: 'text-[#F08A96]',
  violet: 'text-[#B698F5]',
  aqua: 'text-[#63C2D6]',
};

interface SliderPanelProps {
  params: SimParams;
  onChange: (next: SimParams) => void;
  title?: string;
  compact?: boolean;
}

const ParameterSliders: React.FC<SliderPanelProps> = ({ params, onChange, title, compact }) => {
  const update = (key: keyof SimParams, value: number) => {
    onChange({ ...params, [key]: value });
  };

  return (
    <div className={compact ? 'space-y-4' : 'space-y-5'}>
      {title && <h3 className="text-sm font-semibold text-[#F1F7FB]">{title}</h3>}

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <label className="text-[#F1F7FB] font-medium">Nutrients (N & P food)</label>
          <span className="font-mono tabular-nums text-[#5CE6C6]">{params.nutrientSupply.toFixed(2)}×</span>
        </div>
        <input
          type="range"
          min={0.2}
          max={2.5}
          step={0.05}
          value={params.nutrientSupply}
          onChange={(e) => update('nutrientSupply', Number(e.target.value))}
          className="mv-slider w-full"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <label className="text-[#F1F7FB] font-medium">Temperature</label>
          <span className="font-mono tabular-nums text-[#F2C572]">{params.temperatureC} °C</span>
        </div>
        <input
          type="range"
          min={6}
          max={36}
          step={1}
          value={params.temperatureC}
          onChange={(e) => update('temperatureC', Number(e.target.value))}
          className="mv-slider mv-slider-amber w-full"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <label className="text-[#F1F7FB] font-medium">Oxygen supply</label>
          <span className="font-mono tabular-nums text-[#63C2D6]">{params.oxygenSupply.toFixed(2)}×</span>
        </div>
        <input
          type="range"
          min={0.2}
          max={2.0}
          step={0.05}
          value={params.oxygenSupply}
          onChange={(e) => update('oxygenSupply', Number(e.target.value))}
          className="mv-slider mv-slider-aqua w-full"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <label className="text-[#F1F7FB] font-medium">Water pH</label>
          <span className="font-mono tabular-nums text-[#B698F5]">{params.ph.toFixed(1)}</span>
        </div>
        <input
          type="range"
          min={4.5}
          max={9.5}
          step={0.1}
          value={params.ph}
          onChange={(e) => update('ph', Number(e.target.value))}
          className="mv-slider mv-slider-violet w-full"
        />
      </div>
    </div>
  );
};

export const ScenarioStudioPage: React.FC = () => {
  const { depth } = useApp();
  const [tab, setTab] = useState<StudioTab>('single');

  // Single simulation state
  const [draftParams, setDraftParams] = useState<SimParams>(DEFAULT_SIM_PARAMS);
  const [activeParams, setActiveParams] = useState<SimParams>(DEFAULT_SIM_PARAMS);
  const [dayIndex, setDayIndex] = useState<number>(DEFAULT_SIM_PARAMS.durationDays);
  const [playing, setPlaying] = useState(false);

  const result = useMemo(() => runFreshwaterSimulation(activeParams), [activeParams]);
  const hasPendingChanges = JSON.stringify(draftParams) !== JSON.stringify(activeParams);
  const clampedDay = Math.min(dayIndex, result.series.length - 1);
  const currentFrame = result.series[clampedDay] ?? result.series[0];

  // Playback timer
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setDayIndex((prev) => {
        if (prev >= result.series.length - 1) {
          setPlaying(false);
          return result.series.length - 1;
        }
        return prev + 1;
      });
    }, 140);
    return () => clearInterval(id);
  }, [playing, result.series.length]);

  // Two Worlds parallel comparison state
  const [worldAParams, setWorldAParams] = useState<SimParams>(PRESET_SCENARIOS[0].params);
  const [worldBParams, setWorldBParams] = useState<SimParams>(PRESET_SCENARIOS[1].params);
  const resultA = useMemo(() => runFreshwaterSimulation(worldAParams), [worldAParams]);
  const resultB = useMemo(() => runFreshwaterSimulation(worldBParams), [worldBParams]);

  const compareSeries = useMemo(
    () =>
      resultA.series.map((pt, idx) => {
        const b = resultB.series[idx] ?? resultB.series[resultB.series.length - 1];
        return {
          day: pt.day,
          algaeA: pt.algae,
          algaeB: b.algae,
          cyanoA: pt.cyanobacteria,
          cyanoB: b.cyanobacteria,
          oxygenA: pt.oxygen,
          oxygenB: b.oxygen,
        };
      }),
    [resultA, resultB],
  );

  const handleRun = () => {
    setActiveParams(draftParams);
    setDayIndex(draftParams.durationDays);
    setPlaying(false);
  };

  const handlePreset = (p: SimParams) => {
    setDraftParams(p);
    setActiveParams(p);
    setDayIndex(p.durationDays);
    setPlaying(false);
  };

  const handleReset = () => {
    handlePreset(DEFAULT_SIM_PARAMS);
  };

  const handlePlayToggle = () => {
    if (playing) {
      setPlaying(false);
    } else {
      if (clampedDay >= result.series.length - 1) setDayIndex(0);
      setPlaying(true);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm text-[#5CE6C6] font-medium">
            Freshwater Educational Simulation · Illustrative Model
          </p>
          <h1 className="text-3xl lg:text-5xl font-bold text-[#F1F7FB] tracking-tight leading-tight">
            {tab === 'compare' ? 'Two Worlds. Two Outcomes.' : 'Scenario Studio'}
          </h1>
          <p className="text-base text-[#B6CBE0] leading-relaxed">
            {depth === 'simple'
              ? 'Change warmth, food, oxygen, or pH — then watch how pond life shifts over 40 simulated days.'
              : 'Interactive Monod–Lotka–Volterra freshwater ODE model solved with 4th-order Runge–Kutta (RK4).'}
          </p>
        </div>

        <DepthToggle />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#B6D6F2]/16">
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#162C47]/85 border border-[#B6D6F2]/20">
          {([
            { id: 'single', label: 'Single World' },
            { id: 'compare', label: 'Two Worlds' },
            { id: 'model', label: 'Model & Limits' },
          ] as { id: StudioTab; label: string }[]).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                tab === item.id
                  ? 'bg-[#5CE6C6] text-[#0F2034]'
                  : 'text-[#B6CBE0] hover:text-[#F1F7FB]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p className="text-xs text-[#B6CBE0]">
          Outputs are educational simulations — not field forecasts.
        </p>
      </div>

      {/* SINGLE WORLD */}
      {tab === 'single' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Control Column */}
          <aside className="lg:col-span-4 mv-surface rounded-xl p-6 space-y-6">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-[#B6CBE0]">Quick presets</p>
              <div className="grid grid-cols-1 gap-1.5">
                {PRESET_SCENARIOS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePreset(preset.params)}
                    className="text-left rounded-lg px-3 py-2 border border-[#B6D6F2]/18 bg-[#162C47]/80 hover:border-[#5CE6C6]/50 transition-colors"
                  >
                    <p className="text-xs font-semibold text-[#F1F7FB]">{preset.name}</p>
                    <p className="text-[11px] text-[#B6CBE0] mt-0.5">{preset.description}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#B6D6F2]/16">
              <ParameterSliders params={draftParams} onChange={setDraftParams} />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={handleRun}
                className="flex-1 px-4 py-2.5 rounded-lg bg-[#5CE6C6] text-[#0F2034] text-xs font-semibold hover:bg-[#7CECD2] transition-colors whitespace-nowrap"
              >
                {hasPendingChanges ? 'Run Simulation *' : 'Run Simulation'}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#B6D6F2]/20 text-xs font-medium text-[#F1F7FB] hover:bg-[#223F63] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
            </div>
          </aside>

          {/* Visual Stage & Graphs */}
          <div className="lg:col-span-8 space-y-6">
            {/* Live canvas + playback scrubber */}
            <div className="space-y-3">
              <SimulationCanvas state={currentFrame} label="Pond View" />
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePlayToggle}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B3250]/82 border border-[#B6D6F2]/20 text-xs font-medium text-[#F1F7FB] hover:border-[#5CE6C6]/50 transition-colors whitespace-nowrap shrink-0"
                >
                  {playing ? <Pause className="w-3.5 h-3.5 text-[#5CE6C6]" /> : <Play className="w-3.5 h-3.5 text-[#5CE6C6]" />}
                  {playing ? 'Pause' : 'Play Days'}
                </button>
                <input
                  type="range"
                  min={0}
                  max={result.series.length - 1}
                  step={1}
                  value={clampedDay}
                  onChange={(e) => {
                    setPlaying(false);
                    setDayIndex(Number(e.target.value));
                  }}
                  aria-label="Simulation day scrubber"
                  className="mv-slider flex-1"
                />
                <span className="font-mono text-xs tabular-nums text-[#B6CBE0] whitespace-nowrap">
                  Day {currentFrame.day} / {result.params.durationDays}
                </span>
              </div>
            </div>

            {/* Key outcome readout */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mv-surface rounded-xl p-5">
              <div>
                <p className="text-xs text-[#B6CBE0]">Outcome</p>
                <p className={`text-sm font-semibold mt-1 ${STATUS_STYLE[result.summary.statusTone]}`}>
                  {result.summary.ecologicalStatus}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#B6CBE0]">Leader</p>
                <p className="text-sm font-semibold text-[#F1F7FB] mt-1">{result.summary.dominantGroup}</p>
              </div>
              <div>
                <p className="text-xs text-[#B6CBE0]">Final Oxygen</p>
                <p className="text-sm font-mono font-semibold tabular-nums text-[#F1F7FB] mt-1">
                  {result.summary.finalOxygen.toFixed(1)} mg/L
                </p>
              </div>
              <div>
                <p className="text-xs text-[#B6CBE0]">{depth === 'simple' ? 'Balance Score' : 'Shannon H′'}</p>
                <p className="text-sm font-mono font-semibold tabular-nums text-[#F1F7FB] mt-1">
                  {result.summary.shannonIndex.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Population chart */}
            <div className="mv-surface rounded-xl p-5 space-y-3">
              <div>
                <h2 className="text-base font-semibold text-[#F1F7FB]">Population trends over time</h2>
                <p className="text-xs text-[#B6CBE0]">Simulated relative biomass (days 0–{result.params.durationDays})</p>
              </div>
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={result.series}>
                    <CartesianGrid stroke="#2E4F73" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" stroke="#B6CBE0" fontSize={11} />
                    <YAxis stroke="#B6CBE0" fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#162C47', borderColor: '#2E4F73', fontSize: 12, color: '#F1F7FB', borderRadius: 8 }}
                    />
                    <Legend wrapperStyle={{ fontSize: 11, color: '#B6CBE0' }} />
                    <Line type="monotone" dataKey="algae" name="Green Algae" stroke="#5CE6C6" strokeWidth={2.2} dot={false} />
                    <Line type="monotone" dataKey="cyanobacteria" name="Cyanobacteria" stroke="#63C2D6" strokeWidth={2.2} dot={false} />
                    <Line type="monotone" dataKey="bacteria" name="Bacteria" stroke="#F2C572" strokeWidth={2.2} dot={false} />
                    <Line type="monotone" dataKey="protozoa" name="Protozoa" stroke="#B698F5" strokeWidth={2.2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Oxygen & Nutrients chart */}
            <div className="mv-surface rounded-xl p-5 space-y-3">
              <div>
                <h2 className="text-base font-semibold text-[#F1F7FB]">Oxygen & nutrients</h2>
                <p className="text-xs text-[#B6CBE0]">Watch how blooms and decay pull dissolved oxygen down</p>
              </div>
              <div className="h-[210px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={result.series}>
                    <CartesianGrid stroke="#2E4F73" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" stroke="#B6CBE0" fontSize={11} />
                    <YAxis stroke="#B6CBE0" fontSize={11} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#162C47', borderColor: '#2E4F73', fontSize: 12, color: '#F1F7FB', borderRadius: 8 }}
                    />
                    <Legend wrapperStyle={{ fontSize: 11, color: '#B6CBE0' }} />
                    <Area type="monotone" dataKey="oxygen" name="Oxygen (mg/L)" stroke="#5CE6C6" fill="#5CE6C6" fillOpacity={0.18} strokeWidth={2} />
                    <Area type="monotone" dataKey="nutrients" name="Nutrients (mg/L)" stroke="#B698F5" fill="#B698F5" fillOpacity={0.18} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Plain-English explanation */}
            <div className="mv-surface rounded-xl p-6 space-y-3">
              <h2 className="text-base font-semibold text-[#F1F7FB]">What happened & why</h2>
              <ul className="space-y-2">
                {result.summary.explanation.map((line) => (
                  <li key={line} className="text-sm text-[#B6CBE0] leading-relaxed flex gap-2.5">
                    <span className="text-[#5CE6C6] shrink-0">–</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TWO WORLDS COMPARISON */}
      {tab === 'compare' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="mv-surface rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-[#5CE6C6]">World A</p>
                  <p className={`text-sm font-semibold mt-0.5 ${STATUS_STYLE[resultA.summary.statusTone]}`}>
                    {resultA.summary.ecologicalStatus}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWorldAParams(PRESET_SCENARIOS[0].params)}
                  className="text-xs text-[#B6CBE0] hover:text-[#F1F7FB]"
                >
                  Reset A
                </button>
              </div>
              <SimulationCanvas state={resultA.series[resultA.series.length - 1]} label="World A" compact />
              <ParameterSliders params={worldAParams} onChange={setWorldAParams} compact />
            </div>

            <div className="mv-surface rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-medium text-[#B698F5]">World B</p>
                  <p className={`text-sm font-semibold mt-0.5 ${STATUS_STYLE[resultB.summary.statusTone]}`}>
                    {resultB.summary.ecologicalStatus}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWorldBParams(PRESET_SCENARIOS[1].params)}
                  className="text-xs text-[#B6CBE0] hover:text-[#F1F7FB]"
                >
                  Reset B
                </button>
              </div>
              <SimulationCanvas state={resultB.series[resultB.series.length - 1]} label="World B" compact />
              <ParameterSliders params={worldBParams} onChange={setWorldBParams} compact />
            </div>
          </div>

          {/* Comparative overlay charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="mv-surface rounded-xl p-5 space-y-3">
              <h2 className="text-base font-semibold text-[#F1F7FB]">Cyanobacteria bloom risk (A vs B)</h2>
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={compareSeries}>
                    <CartesianGrid stroke="#2E4F73" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" stroke="#B6CBE0" fontSize={11} />
                    <YAxis stroke="#B6CBE0" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#162C47', borderColor: '#2E4F73', fontSize: 12, color: '#F1F7FB', borderRadius: 8 }} />
                    <Legend wrapperStyle={{ fontSize: 11, color: '#B6CBE0' }} />
                    <Line type="monotone" dataKey="cyanoA" name="World A Cyano" stroke="#5CE6C6" strokeWidth={2.2} dot={false} />
                    <Line type="monotone" dataKey="cyanoB" name="World B Cyano" stroke="#F2C572" strokeWidth={2.2} strokeDasharray="5 4" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mv-surface rounded-xl p-5 space-y-3">
              <h2 className="text-base font-semibold text-[#F1F7FB]">Dissolved oxygen (A vs B)</h2>
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={compareSeries}>
                    <CartesianGrid stroke="#2E4F73" strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" stroke="#B6CBE0" fontSize={11} />
                    <YAxis stroke="#B6CBE0" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#162C47', borderColor: '#2E4F73', fontSize: 12, color: '#F1F7FB', borderRadius: 8 }} />
                    <Legend wrapperStyle={{ fontSize: 11, color: '#B6CBE0' }} />
                    <Line type="monotone" dataKey="oxygenA" name="World A O₂" stroke="#5CE6C6" strokeWidth={2.2} dot={false} />
                    <Line type="monotone" dataKey="oxygenB" name="World B O₂" stroke="#B698F5" strokeWidth={2.2} strokeDasharray="5 4" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Outcome delta summary */}
          <div className="mv-surface rounded-xl p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-[#B6CBE0]">Oxygen gap (B − A)</p>
              <p className="text-2xl font-mono font-bold tabular-nums text-[#F1F7FB] mt-1">
                {(resultB.summary.finalOxygen - resultA.summary.finalOxygen >= 0 ? '+' : '')}
                {(resultB.summary.finalOxygen - resultA.summary.finalOxygen).toFixed(1)} mg/L
              </p>
            </div>
            <div>
              <p className="text-xs text-[#B6CBE0]">Bloom difference (B − A)</p>
              <p className="text-2xl font-mono font-bold tabular-nums text-[#F1F7FB] mt-1">
                {(resultB.summary.finalCyano - resultA.summary.finalCyano >= 0 ? '+' : '')}
                {(resultB.summary.finalCyano - resultA.summary.finalCyano).toFixed(2)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#B6CBE0]">Community winners</p>
              <p className="text-sm text-[#F1F7FB] mt-1.5 leading-snug">
                A: <span className="text-[#5CE6C6] font-semibold">{resultA.summary.dominantGroup}</span>
                {' · '}
                B: <span className="text-[#B698F5] font-semibold">{resultB.summary.dominantGroup}</span>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MODEL & LIMITS */}
      {tab === 'model' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="mv-surface rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-bold text-[#F1F7FB]">{MODEL_DOCUMENTATION.title}</h2>
            <div className="space-y-2">
              {MODEL_DOCUMENTATION.equations.map((eq) => (
                <p key={eq} className="font-mono text-xs text-[#5CE6C6] bg-[#122338]/90 rounded-lg px-3.5 py-2 overflow-x-auto border border-[#2E4F73]">
                  {eq}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="mv-surface rounded-xl p-6 space-y-3">
              <h3 className="text-base font-bold text-[#F1F7FB]">Assumptions</h3>
              <ul className="space-y-2">
                {MODEL_DOCUMENTATION.assumptions.map((item) => (
                  <li key={item} className="text-sm text-[#B6CBE0] leading-relaxed">– {item}</li>
                ))}
              </ul>
            </div>

            <div className="mv-surface rounded-xl p-6 space-y-3">
              <h3 className="text-base font-bold text-[#F2C572]">Known limitations</h3>
              <ul className="space-y-2">
                {MODEL_DOCUMENTATION.limitations.map((item) => (
                  <li key={item} className="text-sm text-[#B6CBE0] leading-relaxed">– {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-2 mv-surface rounded-xl overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#B6D6F2]/18 text-xs text-[#B6CBE0]">
                <tr>
                  <th className="px-5 py-3 font-medium">Symbol</th>
                  <th className="px-5 py-3 font-medium">Meaning</th>
                  <th className="px-5 py-3 font-medium">Value</th>
                  <th className="px-5 py-3 font-medium">Basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B6D6F2]/14">
                {MODEL_DOCUMENTATION.parameters.map((p) => (
                  <tr key={p.symbol}>
                    <td className="px-5 py-3 font-mono text-xs text-[#5CE6C6]">{p.symbol}</td>
                    <td className="px-5 py-3 text-[#F1F7FB]">{p.meaning}</td>
                    <td className="px-5 py-3 font-mono text-xs tabular-nums text-[#F1F7FB]">{p.value}</td>
                    <td className="px-5 py-3 text-[#B6CBE0]">{p.basis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
