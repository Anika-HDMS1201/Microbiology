import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { Download } from 'lucide-react';
import {
  GROWTH_PHASES,
  MICRO_DATASETS,
  computeDatasetStats,
  datasetToCsv,
} from '../data/datasets';
import { SIMPLE_GROWTH_PHASES } from '../data/simpleCopy';
import { useApp } from '../context/AppContext';
import { DepthToggle } from '../components/DepthToggle';

export const MicroDataLabPage: React.FC = () => {
  const { depth } = useApp();
  const [primaryId, setPrimaryId] = useState(MICRO_DATASETS[0].id);
  const [compareId, setCompareId] = useState<string>('none');
  const [phaseFilter, setPhaseFilter] = useState<'All' | 'Lag' | 'Log' | 'Stationary' | 'Decline'>('All');

  const primary = MICRO_DATASETS.find((d) => d.id === primaryId) ?? MICRO_DATASETS[0];
  const compare = compareId !== 'none' ? MICRO_DATASETS.find((d) => d.id === compareId) : undefined;
  const stats = useMemo(() => computeDatasetStats(primary), [primary]);

  const chartData = useMemo(
    () =>
      primary.data.map((pt, i) => ({
        timeHr: pt.timeHr,
        primaryPop: pt.population,
        comparePop: compare?.data[i]?.population,
        substrate: pt.substrate,
        phase: pt.phase,
      })),
    [primary, compare],
  );

  const tableRows = useMemo(
    () => (phaseFilter === 'All' ? primary.data : primary.data.filter((d) => d.phase === phaseFilter)),
    [primary, phaseFilter],
  );

  const handleDownloadCsv = () => {
    const csv = datasetToCsv(primary);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${primary.id}-synthetic.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm text-[#5CE6C6] font-medium">Micro Data Lab · Synthetic Educational Data</p>
          <h1 className="text-3xl lg:text-5xl font-bold text-[#F1F7FB] tracking-tight leading-tight">
            See how bacteria grow.
          </h1>
          <p className="text-base text-[#B6CBE0] leading-relaxed">
            {depth === 'simple'
              ? 'Explore the four stages of a bacterial population, compare conditions, and download sample CSV data.'
              : 'Inspect synthetic closed-batch logistic growth curves, OD₆₀₀ approximations, and substrate depletion.'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <DepthToggle />
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#5CE6C6] text-[#0F2034] text-xs font-semibold hover:bg-[#7CECD2] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Download CSV
          </button>
        </div>
      </div>

      {/* 4 Growth Phases interactive strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GROWTH_PHASES.map((phase) => {
          const s = SIMPLE_GROWTH_PHASES[phase.id];
          const isSelected = phaseFilter === phase.id;
          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => setPhaseFilter(isSelected ? 'All' : phase.id)}
              className={`rounded-xl p-5 text-left border transition-colors ${
                isSelected
                  ? 'bg-[#223F63]/88 border-[#5CE6C6] shadow-[0_0_24px_-10px_rgba(92,230,198,0.45)]'
                  : 'mv-surface-interactive'
              }`}
            >
              <p className="text-xs font-mono tabular-nums" style={{ color: phase.color }}>
                {phase.number}. {phase.id}
              </p>
              <h2 className="text-base font-bold text-[#F1F7FB] mt-1">
                {depth === 'simple' && s ? s.headline : phase.name}
              </h2>
              <p className="text-xs text-[#B6CBE0] mt-1.5 leading-relaxed">
                {depth === 'simple' && s ? s.oneLiner : phase.details}
              </p>
            </button>
          );
        })}
      </section>

      {/* Dataset controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#B6D6F2]/16">
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-xs text-[#B6CBE0] flex items-center gap-2">
            Dataset
            <select
              value={primaryId}
              onChange={(e) => setPrimaryId(e.target.value)}
              className="rounded-lg bg-[#162C47]/88 border border-[#B6D6F2]/20 px-3 py-1.5 text-xs text-[#F1F7FB] outline-none focus:border-[#5CE6C6]"
            >
              {MICRO_DATASETS.map((d) => (
                <option key={d.id} value={d.id}>{d.shortLabel}</option>
              ))}
            </select>
          </label>

          <label className="text-xs text-[#B6CBE0] flex items-center gap-2">
            Compare with
            <select
              value={compareId}
              onChange={(e) => setCompareId(e.target.value)}
              className="rounded-lg bg-[#162C47]/88 border border-[#B6D6F2]/20 px-3 py-1.5 text-xs text-[#F1F7FB] outline-none focus:border-[#5CE6C6]"
            >
              <option value="none">None</option>
              {MICRO_DATASETS.filter((d) => d.id !== primaryId).map((d) => (
                <option key={d.id} value={d.id}>{d.shortLabel}</option>
              ))}
            </select>
          </label>
        </div>

        <p className="text-xs text-[#B6CBE0]">
          {primary.conditionSummary}
        </p>
      </div>

      {/* Main Chart + Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 mv-surface rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#F1F7FB]">{primary.name}</h2>
              <p className="text-xs text-[#B6CBE0]">{primary.unitLabel} vs. time (hours) · Illustrative synthetic curve</p>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid stroke="#2E4F73" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="timeHr" stroke="#B6CBE0" fontSize={11} unit="h" />
                <YAxis stroke="#B6CBE0" fontSize={11} domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#162C47', borderColor: '#2E4F73', fontSize: 12, color: '#F1F7FB', borderRadius: 8 }}
                />
                <Legend wrapperStyle={{ fontSize: 11, color: '#B6CBE0' }} />
                <Line
                  type="monotone"
                  dataKey="primaryPop"
                  name={primary.shortLabel}
                  stroke="#5CE6C6"
                  strokeWidth={2.4}
                  dot={false}
                />
                {compare && (
                  <Line
                    type="monotone"
                    dataKey="comparePop"
                    name={compare.shortLabel}
                    stroke="#B698F5"
                    strokeWidth={2.2}
                    strokeDasharray="5 4"
                    dot={false}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-5">
          <div className="mv-surface rounded-xl p-6 grid grid-cols-2 gap-5">
            <div>
              <p className="text-xs text-[#B6CBE0]">Peak population</p>
              <p className="text-xl font-mono font-bold tabular-nums text-[#F1F7FB] mt-1">{stats.peakPop}</p>
            </div>
            <div>
              <p className="text-xs text-[#B6CBE0]">Peak time</p>
              <p className="text-xl font-mono font-bold tabular-nums text-[#F1F7FB] mt-1">{stats.peakTimeHr} h</p>
            </div>
            <div>
              <p className="text-xs text-[#B6CBE0]">Food used</p>
              <p className="text-xl font-mono font-bold tabular-nums text-[#5CE6C6] mt-1">{stats.substrateConsumedPct}%</p>
            </div>
            <div>
              <p className="text-xs text-[#B6CBE0]">Final level</p>
              <p className="text-xl font-mono font-bold tabular-nums text-[#F1F7FB] mt-1">{stats.finalPop}</p>
            </div>
          </div>

          <div className="mv-surface rounded-xl p-6 space-y-2">
            <h3 className="text-sm font-semibold text-[#F1F7FB]">What this curve shows</h3>
            <p className="text-sm text-[#B6CBE0] leading-relaxed">{primary.scientificMeaning}</p>
            {depth === 'deep' && (
              <p className="text-xs text-[#B6CBE0]/85 pt-2 border-t border-[#B6D6F2]/16 leading-relaxed">
                {primary.methodologyNote}
              </p>
            )}
          </div>
        </aside>
      </div>

      {/* Filterable Data Table */}
      <div className="mv-surface rounded-xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#B6D6F2]/18">
          <h2 className="text-sm font-semibold text-[#F1F7FB]">
            Sample readings ({phaseFilter === 'All' ? 'All phases' : `${phaseFilter} phase`})
          </h2>
          <div className="flex flex-wrap items-center gap-1">
            {(['All', 'Lag', 'Log', 'Stationary', 'Decline'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPhaseFilter(p)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                  phaseFilter === p ? 'bg-[#5CE6C6] text-[#0F2034]' : 'text-[#B6CBE0] hover:text-[#F1F7FB]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto max-h-80">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-[#162C47] border-b border-[#B6D6F2]/18 text-xs text-[#B6CBE0]">
              <tr>
                <th className="px-6 py-3 font-medium">Time (h)</th>
                <th className="px-6 py-3 font-medium">Log₁₀ Pop</th>
                <th className="px-6 py-3 font-medium">OD₆₀₀</th>
                <th className="px-6 py-3 font-medium">Nutrient (g/L)</th>
                <th className="px-6 py-3 font-medium">Phase</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#B6D6F2]/12 font-mono text-xs tabular-nums">
              {tableRows.map((row) => (
                <tr key={row.timeHr} className="hover:bg-[#223F63]/50">
                  <td className="px-6 py-2.5 text-[#F1F7FB]">{row.timeHr}</td>
                  <td className="px-6 py-2.5 text-[#5CE6C6]">{row.population.toFixed(2)}</td>
                  <td className="px-6 py-2.5 text-[#B6CBE0]">{row.od600.toFixed(3)}</td>
                  <td className="px-6 py-2.5 text-[#F2C572]">{row.substrate.toFixed(2)}</td>
                  <td className="px-6 py-2.5 font-sans text-[#F1F7FB]">{row.phase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
