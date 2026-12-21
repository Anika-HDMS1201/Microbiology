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
  AreaChart,
  Area,
} from 'recharts';
import { Download, Info, GitCompare, Filter, Table2 } from 'lucide-react';
import {
  GROWTH_PHASES,
  MICRO_DATASETS,
  computeDatasetStats,
  datasetToCsv,
  type DataPoint,
} from '../data/datasets';

export const MicroDataLabPage: React.FC = () => {
  const [primaryId, setPrimaryId] = useState(MICRO_DATASETS[0].id);
  const [compareId, setCompareId] = useState<string>(MICRO_DATASETS[1].id);
  const [showCompare, setShowCompare] = useState(true);
  const [phaseFilter, setPhaseFilter] = useState<'All' | DataPoint['phase']>('All');

  const primary = useMemo(
    () => MICRO_DATASETS.find((d) => d.id === primaryId) || MICRO_DATASETS[0],
    [primaryId],
  );
  const secondary = useMemo(
    () => MICRO_DATASETS.find((d) => d.id === compareId) || MICRO_DATASETS[1],
    [compareId],
  );

  const primaryStats = useMemo(() => computeDatasetStats(primary), [primary]);
  const secondaryStats = useMemo(() => computeDatasetStats(secondary), [secondary]);

  const chartData = useMemo(() => {
    return primary.data.map((pt, i) => ({
      timeHr: pt.timeHr,
      primaryPop: pt.population,
      primarySub: pt.substrate,
      primaryOd: pt.od600,
      phase: pt.phase,
      secondaryPop: secondary.data[i]?.population ?? null,
      secondarySub: secondary.data[i]?.substrate ?? null,
    }));
  }, [primary, secondary]);

  const tableRows = useMemo(() => {
    if (phaseFilter === 'All') return primary.data;
    return primary.data.filter((d) => d.phase === phaseFilter);
  }, [primary, phaseFilter]);

  const handleDownloadCsv = () => {
    const csv = datasetToCsv(primary);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `microverse_${primary.id}_synthetic.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#65DFBD]">
            Quantitative Microbiology Dashboard
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
            Micro Data Lab
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#91A9B1] sm:text-base">
            Analyze bacterial growth curves across all four classic growth phases, compare two illustrative datasets side by side, inspect statistics, and export CSV files.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadCsv}
          className="inline-flex items-center gap-2 self-start rounded-full bg-[#65DFBD] px-5 py-2.5 text-xs font-semibold text-[#07121C] transition hover:bg-[#7ee8ca] md:self-auto"
        >
          <Download className="h-4 w-4" /> Download Dataset CSV
        </button>
      </div>

      {/* Synthetic Notice */}
      <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#5BA8B5]/30 bg-[#5BA8B5]/10 px-4 py-3 text-xs text-[#E7F2F2]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5BA8B5]" />
        <span>
          <strong>Synthetic Educational Datasets:</strong> All curves and table values in Micro Data Lab are mathematically generated illustrative datasets designed for teaching bacterial growth phases and kinetic comparisons. They are <em>not</em> raw experimental laboratory measurements.
        </span>
      </div>

      {/* 4 Classic Growth Phases */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {GROWTH_PHASES.map((phase) => (
          <button
            key={phase.id}
            type="button"
            onClick={() => setPhaseFilter(phaseFilter === phase.id ? 'All' : phase.id)}
            className={`mv-card rounded-2xl p-4 text-left transition ${
              phaseFilter === phase.id ? 'border-[#65DFBD]/70 bg-[#142836]' : 'hover:border-white/25'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-[#91A9B1]">PHASE {phase.number}</span>
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: phase.color }} />
            </div>
            <h3 className="mt-2 text-sm font-semibold text-[#E7F2F2]">{phase.name}</h3>
            <p className="mt-1 text-[11px] font-medium" style={{ color: phase.color }}>
              {phase.summary}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#91A9B1]">{phase.details}</p>
          </button>
        ))}
      </div>

      {/* Dataset Selectors */}
      <div className="mt-8 grid gap-4 rounded-2xl border border-white/10 bg-[#101F2A]/75 p-4 md:grid-cols-12 md:items-end">
        <div className="md:col-span-5">
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#65DFBD]">
            Primary Dataset
          </label>
          <select
            value={primaryId}
            onChange={(e) => setPrimaryId(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#07121C] px-3.5 py-2.5 text-xs text-[#E7F2F2] outline-none focus:border-[#65DFBD]/50"
          >
            {MICRO_DATASETS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.category})
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-5">
          <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#A98AE8]">
            Comparison Dataset
          </label>
          <select
            value={compareId}
            onChange={(e) => setCompareId(e.target.value)}
            disabled={!showCompare}
            className="w-full rounded-xl border border-white/10 bg-[#07121C] px-3.5 py-2.5 text-xs text-[#E7F2F2] outline-none focus:border-[#A98AE8]/50 disabled:opacity-50"
          >
            {MICRO_DATASETS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.category})
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <button
            type="button"
            onClick={() => setShowCompare((v) => !v)}
            className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition ${
              showCompare
                ? 'border-[#A98AE8]/50 bg-[#A98AE8]/16 text-[#A98AE8]'
                : 'border-white/12 bg-[#07121C] text-[#91A9B1]'
            }`}
          >
            <GitCompare className="h-3.5 w-3.5" />
            {showCompare ? 'Comparing' : 'Compare'}
          </button>
        </div>
      </div>

      {/* Statistical Summary Cards */}
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Peak Population (Primary)',
            value: `${primaryStats.peakPop} log₁₀`,
            sub: `Reached at ${primaryStats.peakTimeHr} h${showCompare ? ` · Comp: ${secondaryStats.peakPop}` : ''}`,
            color: '#65DFBD',
          },
          {
            label: 'Mean Population',
            value: `${primaryStats.meanPop} log₁₀`,
            sub: showCompare ? `Comparison mean: ${secondaryStats.meanPop}` : '48 h batch average',
            color: '#5BA8B5',
          },
          {
            label: 'Final Population (48 h)',
            value: `${primaryStats.finalPop} log₁₀`,
            sub: showCompare ? `Comparison final: ${secondaryStats.finalPop}` : 'Decline / post-stationary',
            color: '#A98AE8',
          },
          {
            label: 'Substrate Utilized',
            value: `${primaryStats.substrateConsumedPct}%`,
            sub: showCompare ? `Comparison: ${secondaryStats.substrateConsumedPct}%` : 'Illustrative depletion',
            color: '#E9B872',
          },
        ].map((stat) => (
          <div key={stat.label} className="mv-card rounded-2xl p-4">
            <div className="text-[11px] text-[#91A9B1]">{stat.label}</div>
            <div className="mt-1 font-mono text-2xl font-bold" style={{ color: stat.color }}>
              {stat.value}
            </div>
            <div className="mt-1 text-[11px] text-[#91A9B1]">{stat.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="mv-card rounded-2xl p-5 lg:col-span-7">
          <h3 className="text-sm font-semibold text-[#E7F2F2]">
            Growth Curve Comparison ({primary.unitLabel})
          </h3>
          <p className="mt-0.5 text-[11px] text-[#91A9B1]">{primary.conditionSummary}</p>
          <div className="mt-4 h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(145,169,177,0.12)" />
                <XAxis dataKey="timeHr" stroke="#91A9B1" fontSize={11} unit="h" />
                <YAxis stroke="#91A9B1" fontSize={11} domain={[4.5, 9.5]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0A1722',
                    borderColor: 'rgba(101,223,189,0.35)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line
                  type="monotone"
                  dataKey="primaryPop"
                  name={primary.shortLabel}
                  stroke={primary.accentColor}
                  strokeWidth={2.5}
                  dot={{ r: 2.5 }}
                />
                {showCompare && (
                  <Line
                    type="monotone"
                    dataKey="secondaryPop"
                    name={secondary.shortLabel}
                    stroke="#A98AE8"
                    strokeWidth={2.2}
                    strokeDasharray="6 4"
                    dot={false}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mv-card rounded-2xl p-5 lg:col-span-5">
          <h3 className="text-sm font-semibold text-[#E7F2F2]">Substrate Depletion (g/L, Illustrative)</h3>
          <p className="mt-0.5 text-[11px] text-[#91A9B1]">
            Tracks how available nutrients fall during exponential doubling.
          </p>
          <div className="mt-4 h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(145,169,177,0.12)" />
                <XAxis dataKey="timeHr" stroke="#91A9B1" fontSize={11} unit="h" />
                <YAxis stroke="#91A9B1" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0A1722',
                    borderColor: 'rgba(233,184,114,0.35)',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Area
                  type="monotone"
                  dataKey="primarySub"
                  name={`${primary.shortLabel} Substrate`}
                  stroke="#E9B872"
                  fill="rgba(233,184,114,0.18)"
                  strokeWidth={2}
                />
                {showCompare && (
                  <Area
                    type="monotone"
                    dataKey="secondarySub"
                    name={`${secondary.shortLabel} Substrate`}
                    stroke="#5BA8B5"
                    fill="rgba(91,168,181,0.14)"
                    strokeWidth={2}
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Scientific Meaning Box */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="mv-card rounded-2xl p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#65DFBD]">
            Scientific Meaning — Primary Dataset
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#91A9B1]">{primary.scientificMeaning}</p>
        </div>
        <div className="mv-card rounded-2xl p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5BA8B5]">
            Methodology Note
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#91A9B1]">{primary.methodologyNote}</p>
        </div>
      </div>

      {/* Data Table with Filter */}
      <div className="mt-8 mv-card overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#E7F2F2]">
            <Table2 className="h-4 w-4 text-[#65DFBD]" />
            Sample Data Table ({tableRows.length} rows)
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-[#91A9B1]" />
            {(['All', 'Lag', 'Log', 'Stationary', 'Decline'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPhaseFilter(p)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                  phaseFilter === p
                    ? 'bg-[#65DFBD] text-[#07121C]'
                    : 'border border-white/10 bg-[#07121C] text-[#91A9B1] hover:text-[#E7F2F2]'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className="max-h-[340px] overflow-auto">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-[#07121C] text-[11px] uppercase tracking-wider text-[#91A9B1]">
              <tr>
                <th className="px-4 py-3">Time (h)</th>
                <th className="px-4 py-3">Growth Phase</th>
                <th className="px-4 py-3">Population (log₁₀)</th>
                <th className="px-4 py-3">OD₆₀₀ (illustrative)</th>
                <th className="px-4 py-3">Substrate (g/L)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/6 text-[#E7F2F2]">
              {tableRows.map((row) => (
                <tr key={row.timeHr} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-2.5 font-mono">{row.timeHr}</td>
                  <td className="px-4 py-2.5">
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px]">
                      {row.phase}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-[#65DFBD]">{row.population.toFixed(2)}</td>
                  <td className="px-4 py-2.5 font-mono text-[#5BA8B5]">{row.od600.toFixed(3)}</td>
                  <td className="px-4 py-2.5 font-mono text-[#E9B872]">{row.substrate.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
