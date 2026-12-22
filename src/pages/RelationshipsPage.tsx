import React, { useState } from 'react';
import { ArrowLeftRight, ExternalLink } from 'lucide-react';
import { RELATIONSHIPS, type RelationshipId } from '../data/relationships';
import { SIMPLE_RELATIONSHIPS } from '../data/simpleCopy';
import { useApp } from '../context/AppContext';
import { OrganismDiagram } from '../components/OrganismDiagram';
import { DepthToggle } from '../components/DepthToggle';

export const RelationshipsPage: React.FC = () => {
  const { depth, openOrganism } = useApp();
  const [selectedId, setSelectedId] = useState<RelationshipId>('mutualism');

  const active = RELATIONSHIPS.find((r) => r.id === selectedId) ?? RELATIONSHIPS[0];
  const simple = SIMPLE_RELATIONSHIPS[active.id];

  const outcomeClass = (tone: 'positive' | 'neutral' | 'negative') =>
    tone === 'positive'
      ? 'text-[#5CE6C6]'
      : tone === 'negative'
        ? 'text-[#F08A96]'
        : 'text-[#B6CBE0]';

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm text-[#5CE6C6] font-medium">Relationship Lab</p>
          <h1 className="text-3xl lg:text-5xl font-bold text-[#F1F7FB] tracking-tight leading-tight">
            How microbes team up — or clash.
          </h1>
          <p className="text-base text-[#B6CBE0] leading-relaxed">
            {depth === 'simple'
              ? 'Pick an interaction to see who wins, who loses, and what changes the balance.'
              : 'Explore six core ecological interaction categories using documented real-world microbial pairings.'}
          </p>
        </div>
        <DepthToggle />
      </div>

      {/* Interactive selector tabs */}
      <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#162C47]/85 border border-[#B6D6F2]/20 backdrop-blur-md">
        {RELATIONSHIPS.map((rel) => {
          const s = SIMPLE_RELATIONSHIPS[rel.id];
          const isActive = rel.id === selectedId;
          return (
            <button
              key={rel.id}
              type="button"
              onClick={() => setSelectedId(rel.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-[#5CE6C6] text-[#0F2034]'
                  : 'text-[#B6CBE0] hover:text-[#F1F7FB] hover:bg-[#223F63]'
              }`}
            >
              {rel.name}
              {depth === 'simple' && s ? ` · ${s.simpleTitle}` : ` ${rel.notation}`}
            </button>
          );
        })}
      </div>

      {/* Interactive dual-organism stage */}
      <div className="mv-surface rounded-xl p-6 lg:p-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs text-[#B6CBE0]">
              {active.ecosystemContext} · {active.notation}
            </p>
            <h2 className="text-2xl lg:text-3xl font-bold text-[#F1F7FB]">
              {active.name}
              {depth === 'simple' && simple ? ` — ${simple.simpleTitle}` : ''}
            </h2>
          </div>
          <p className="text-sm text-[#B6CBE0] max-w-md md:text-right">
            {depth === 'simple' && simple ? simple.simpleSummary : active.tagline}
          </p>
        </div>

        {/* Visual diagram row */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-6 items-center">
          {/* Partner A */}
          <div className="rounded-xl bg-[#162C47]/80 border border-[#B6D6F2]/18 p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className={`text-xs font-semibold ${outcomeClass(active.organismA.outcomeTone)}`}>
                  {active.organismA.outcome}
                </p>
                <h3 className="text-lg font-bold text-[#F1F7FB] mt-0.5 italic">
                  {active.organismA.name}
                </h3>
                <p className="text-xs text-[#B6CBE0]">{active.organismA.shortRole}</p>
              </div>
              <OrganismDiagram type={active.organismA.morphology} color={active.accentColor} size={76} />
            </div>

            <div className="space-y-2 pt-3 border-t border-[#B6D6F2]/16 text-sm">
              <p className="text-[#B6CBE0]">
                <span className="text-[#F1F7FB] font-medium">Gives: </span>
                {active.organismA.contributes}
              </p>
              <p className="text-[#B6CBE0]">
                <span className="text-[#F1F7FB] font-medium">Gets: </span>
                {active.organismA.receives}
              </p>
            </div>

            {active.organismA.id && (
              <button
                type="button"
                onClick={() => openOrganism(active.organismA.id!)}
                className="text-xs font-medium text-[#5CE6C6] hover:text-[#F1F7FB] transition-colors"
              >
                Inspect 3D profile →
              </button>
            )}
          </div>

          {/* Exchange center */}
          <div className="flex flex-col items-center justify-center gap-3 px-2 py-2 text-center">
            <ArrowLeftRight className="w-7 h-7" style={{ color: active.accentColor }} />
            <div className="space-y-1.5 max-w-[200px]">
              <p className="text-xs font-medium text-[#F1F7FB] leading-snug">
                → {active.exchangeLabelAtoB}
              </p>
              <p className="text-xs text-[#B6CBE0] leading-snug">
                ← {active.exchangeLabelBtoA}
              </p>
            </div>
          </div>

          {/* Partner B */}
          <div className="rounded-xl bg-[#162C47]/80 border border-[#B6D6F2]/18 p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className={`text-xs font-semibold ${outcomeClass(active.organismB.outcomeTone)}`}>
                  {active.organismB.outcome}
                </p>
                <h3 className="text-lg font-bold text-[#F1F7FB] mt-0.5 italic">
                  {active.organismB.name}
                </h3>
                <p className="text-xs text-[#B6CBE0]">{active.organismB.shortRole}</p>
              </div>
              <OrganismDiagram type={active.organismB.morphology} color="#B698F5" size={76} />
            </div>

            <div className="space-y-2 pt-3 border-t border-[#B6D6F2]/16 text-sm">
              <p className="text-[#B6CBE0]">
                <span className="text-[#F1F7FB] font-medium">Gives: </span>
                {active.organismB.contributes}
              </p>
              <p className="text-[#B6CBE0]">
                <span className="text-[#F1F7FB] font-medium">Gets: </span>
                {active.organismB.receives}
              </p>
            </div>

            {active.organismB.id && (
              <button
                type="button"
                onClick={() => openOrganism(active.organismB.id!)}
                className="text-xs font-medium text-[#5CE6C6] hover:text-[#F1F7FB] transition-colors"
              >
                Inspect 3D profile →
              </button>
            )}
          </div>
        </div>

        {/* Explanation footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#B6D6F2]/16">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#F1F7FB]">
              {depth === 'simple' ? 'The short story' : 'Ecological mechanism'}
            </h3>
            <p className="text-sm text-[#B6CBE0] leading-relaxed">
              {depth === 'simple' && simple ? simple.simpleOutcome : active.explanation}
            </p>
            {depth === 'deep' && (
              <ul className="space-y-1.5 pt-2">
                {active.environmentalConditions.map((cond) => (
                  <li key={cond} className="text-xs text-[#B6CBE0] leading-relaxed">
                    – {cond}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-[#F1F7FB]">
              {depth === 'simple' ? 'What flips the balance?' : 'Environmental shift condition'}
            </h3>
            <p className="text-sm text-[#B6CBE0] leading-relaxed">
              {depth === 'simple' && simple ? simple.simpleShift : active.shiftCondition}
            </p>
            <a
              href={active.reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 pt-2 text-xs font-medium text-[#5CE6C6] hover:text-[#F1F7FB] transition-colors"
            >
              <span>{active.reference.title}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
