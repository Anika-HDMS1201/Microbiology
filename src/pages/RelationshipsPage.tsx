import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, ExternalLink, AlertTriangle, CheckCircle2, MinusCircle, XCircle, Sparkles } from 'lucide-react';
import { RELATIONSHIPS, type RelationshipId } from '../data/relationships';
import { getOrganismById, type OrganismProfile } from '../data/organisms';
import { OrganismDiagram } from '../components/OrganismDiagram';
import { OrganismDrawer } from '../components/OrganismDrawer';

const OUTCOME_BADGE = {
  positive: { icon: CheckCircle2, cls: 'border-[#65DFBD]/35 bg-[#65DFBD]/12 text-[#65DFBD]' },
  neutral: { icon: MinusCircle, cls: 'border-[#5BA8B5]/35 bg-[#5BA8B5]/12 text-[#5BA8B5]' },
  negative: { icon: XCircle, cls: 'border-[#E8828A]/35 bg-[#E8828A]/12 text-[#E8828A]' },
};

export const RelationshipsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialType = (searchParams.get('type') as RelationshipId) || 'mutualism';
  const activeId: RelationshipId = RELATIONSHIPS.some((r) => r.id === initialType) ? initialType : 'mutualism';

  const [inspectedOrg, setInspectedOrg] = useState<OrganismProfile | null>(null);
  const [activeFocus, setActiveFocus] = useState<'both' | 'a' | 'b'>('both');

  const rel = useMemo(
    () => RELATIONSHIPS.find((r) => r.id === activeId) || RELATIONSHIPS[0],
    [activeId],
  );

  const selectType = (id: RelationshipId) => {
    setSearchParams({ type: id });
    setActiveFocus('both');
  };

  const badgeA = OUTCOME_BADGE[rel.organismA.outcomeTone];
  const badgeB = OUTCOME_BADGE[rel.organismB.outcomeTone];
  const IconA = badgeA.icon;
  const IconB = badgeB.icon;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#5BA8B5]">
          Ecological Network Dynamics
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
          Microbial Relationship Visualisation
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#91A9B1] sm:text-base">
          Select any ecological interaction to explore realistic microbial pairings, directional exchanges, net fitness outcomes, and the environmental shifts that reshape the relationship.
        </p>
      </div>

      {/* Selector Tabs */}
      <div className="mt-8 flex flex-wrap gap-2.5">
        {RELATIONSHIPS.map((r) => {
          const active = r.id === activeId;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => selectType(r.id)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
                active
                  ? 'border-[#65DFBD]/60 bg-[#65DFBD]/15 text-[#E7F2F2]'
                  : 'border-white/10 bg-[#101F2A]/75 text-[#91A9B1] hover:border-white/25 hover:text-[#E7F2F2]'
              }`}
            >
              <span>{r.name}</span>
              <span className="ml-2 font-mono text-[10px]" style={{ color: r.accentColor }}>
                {r.notation}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Dual-Organism Diagram */}
      <div className="mt-8 rounded-3xl border border-white/10 bg-gradient-to-br from-[#0D1E2B] to-[#08131D] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-2xl font-bold text-[#E7F2F2]">{rel.name}</h2>
              <span
                className="rounded-full px-3 py-0.5 font-mono text-xs font-medium"
                style={{ backgroundColor: `${rel.accentColor}20`, color: rel.accentColor }}
              >
                {rel.notation}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#5BA8B5]">{rel.ecosystemContext} · {rel.realExample}</p>
          </div>
          <span className="rounded-full border border-white/10 bg-[#07121C] px-3 py-1 text-[11px] text-[#91A9B1]">
            Click either organism node to focus
          </span>
        </div>

        {/* Diagram Grid */}
        <div className="mt-8 grid items-center gap-6 lg:grid-cols-11">
          {/* Organism A Node */}
          <div
            onClick={() => setActiveFocus(activeFocus === 'a' ? 'both' : 'a')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setActiveFocus(activeFocus === 'a' ? 'both' : 'a')}
            className={`cursor-pointer rounded-2xl border p-5 transition lg:col-span-4 ${
              activeFocus === 'a'
                ? 'border-[#65DFBD] bg-[#142B3A] shadow-[0_0_32px_-12px_rgba(101,223,189,0.5)]'
                : 'border-white/12 bg-[#101F2A]/85 hover:border-[#65DFBD]/45'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${badgeA.cls}`}>
                <IconA className="h-3 w-3" /> {rel.organismA.outcome}
              </span>
              {rel.organismA.id && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const found = getOrganismById(rel.organismA.id!);
                    if (found) setInspectedOrg(found);
                  }}
                  className="text-[10px] font-medium text-[#65DFBD] hover:underline"
                >
                  Open Profile →
                </button>
              )}
            </div>

            <div className="my-4 flex justify-center">
              <div className="rounded-2xl border border-white/8 bg-[#07121C] p-3">
                <OrganismDiagram type={rel.organismA.morphology} color={rel.accentColor} size={88} />
              </div>
            </div>

            <h3 className="text-center text-base font-semibold italic text-[#E7F2F2]">
              {rel.organismA.name}
            </h3>
            <p className="mt-0.5 text-center text-xs text-[#91A9B1]">{rel.organismA.shortRole}</p>

            <div className="mt-4 space-y-2 border-t border-white/8 pt-3 text-xs">
              <div>
                <span className="font-semibold text-[#65DFBD]">Contributes: </span>
                <span className="text-[#91A9B1]">{rel.organismA.contributes}</span>
              </div>
              <div>
                <span className="font-semibold text-[#A98AE8]">Receives / Effect: </span>
                <span className="text-[#91A9B1]">{rel.organismA.receives}</span>
              </div>
            </div>
          </div>

          {/* Exchange Arrows Center */}
          <div className="flex flex-col items-center justify-center gap-4 lg:col-span-3">
            <div className="w-full rounded-xl border border-white/10 bg-[#07121C]/80 px-3.5 py-3 text-center">
              <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#65DFBD]">
                <span>A</span>
                <ArrowRight className="h-4 w-4" />
                <span>B</span>
              </div>
              <div className="mt-1 text-xs font-medium text-[#E7F2F2]">{rel.exchangeLabelAtoB}</div>
            </div>

            <div
              className="flex h-10 w-10 items-center justify-center rounded-full border text-xs font-mono"
              style={{ borderColor: `${rel.accentColor}55`, color: rel.accentColor, backgroundColor: `${rel.accentColor}12` }}
            >
              ↔
            </div>

            <div className="w-full rounded-xl border border-white/10 bg-[#07121C]/80 px-3.5 py-3 text-center">
              <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#A98AE8]">
                <span>A</span>
                <ArrowLeft className="h-4 w-4" />
                <span>B</span>
              </div>
              <div className="mt-1 text-xs font-medium text-[#E7F2F2]">{rel.exchangeLabelBtoA}</div>
            </div>
          </div>

          {/* Organism B Node */}
          <div
            onClick={() => setActiveFocus(activeFocus === 'b' ? 'both' : 'b')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setActiveFocus(activeFocus === 'b' ? 'both' : 'b')}
            className={`cursor-pointer rounded-2xl border p-5 transition lg:col-span-4 ${
              activeFocus === 'b'
                ? 'border-[#A98AE8] bg-[#182135] shadow-[0_0_32px_-12px_rgba(169,138,232,0.5)]'
                : 'border-white/12 bg-[#101F2A]/85 hover:border-[#A98AE8]/45'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-medium ${badgeB.cls}`}>
                <IconB className="h-3 w-3" /> {rel.organismB.outcome}
              </span>
              {rel.organismB.id && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const found = getOrganismById(rel.organismB.id!);
                    if (found) setInspectedOrg(found);
                  }}
                  className="text-[10px] font-medium text-[#A98AE8] hover:underline"
                >
                  Open Profile →
                </button>
              )}
            </div>

            <div className="my-4 flex justify-center">
              <div className="rounded-2xl border border-white/8 bg-[#07121C] p-3">
                <OrganismDiagram type={rel.organismB.morphology} color="#A98AE8" size={88} />
              </div>
            </div>

            <h3 className="text-center text-base font-semibold italic text-[#E7F2F2]">
              {rel.organismB.name}
            </h3>
            <p className="mt-0.5 text-center text-xs text-[#91A9B1]">{rel.organismB.shortRole}</p>

            <div className="mt-4 space-y-2 border-t border-white/8 pt-3 text-xs">
              <div>
                <span className="font-semibold text-[#65DFBD]">Contributes: </span>
                <span className="text-[#91A9B1]">{rel.organismB.contributes}</span>
              </div>
              <div>
                <span className="font-semibold text-[#A98AE8]">Receives / Effect: </span>
                <span className="text-[#91A9B1]">{rel.organismB.receives}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Explanation & Environmental Drivers */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="mv-card rounded-2xl p-6 lg:col-span-2">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-[#E7F2F2]">
            <Sparkles className="h-4 w-4 text-[#65DFBD]" /> Scientific Explanation
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#91A9B1]">{rel.explanation}</p>

          <div className="mt-5 rounded-xl border border-[#E9B872]/25 bg-[#E9B872]/8 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E9B872]">
              <AlertTriangle className="h-4 w-4" /> Context-Dependent Shift
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E7F2F2]/90">{rel.shiftCondition}</p>
          </div>
        </div>

        <div className="mv-card flex flex-col justify-between rounded-2xl p-6">
          <div>
            <h3 className="text-sm font-semibold text-[#E7F2F2]">Influencing Conditions</h3>
            <ul className="mt-3 space-y-2.5">
              {rel.environmentalConditions.map((cond, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#91A9B1]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5BA8B5]" />
                  <span>{cond}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <a
              href={rel.reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#65DFBD] hover:underline"
            >
              {rel.reference.title}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <OrganismDrawer organism={inspectedOrg} onClose={() => setInspectedOrg(null)} />
    </div>
  );
};
