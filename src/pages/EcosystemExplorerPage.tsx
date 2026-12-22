import React, { useState, useMemo } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ECOSYSTEMS, type EcosystemId } from '../data/ecosystems';
import { getOrganismsByEcosystem } from '../data/organisms';
import { SIMPLE_ECOSYSTEMS, SIMPLE_ORGANISMS } from '../data/simpleCopy';
import { useApp } from '../context/AppContext';
import { ThreeEcosystemScene } from '../components/ThreeEcosystemScene';
import { OrganismDiagram } from '../components/OrganismDiagram';
import { DepthToggle } from '../components/DepthToggle';

export const EcosystemExplorerPage: React.FC = () => {
  const { depth, selectedOrganismId, openOrganism } = useApp();
  const [ecosystemId, setEcosystemId] = useState<EcosystemId>('freshwater');

  const ecosystem = useMemo(
    () => ECOSYSTEMS.find((e) => e.id === ecosystemId) ?? ECOSYSTEMS[0],
    [ecosystemId],
  );
  const simpleEco = SIMPLE_ECOSYSTEMS[ecosystem.id];
  const members = useMemo(() => getOrganismsByEcosystem(ecosystem.id), [ecosystem.id]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 lg:py-14 space-y-12">
      {/* Header row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-sm text-[#5CE6C6] font-medium">3D Ecosystem Explorer</p>
          <h1 className="text-3xl lg:text-5xl font-bold text-[#F1F7FB] tracking-tight leading-tight">
            {depth === 'simple' && simpleEco ? simpleEco.label : ecosystem.name}
          </h1>
          <p className="text-base text-[#B6CBE0] leading-relaxed">
            {depth === 'simple' && simpleEco ? simpleEco.shortHook : ecosystem.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[#162C47]/85 border border-[#B6D6F2]/20">
            {ECOSYSTEMS.map((eco) => (
              <button
                key={eco.id}
                type="button"
                onClick={() => setEcosystemId(eco.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  eco.id === ecosystemId
                    ? 'bg-[#5CE6C6] text-[#0F2034]'
                    : 'text-[#B6CBE0] hover:text-[#F1F7FB]'
                }`}
              >
                {eco.id === 'freshwater' ? 'Freshwater' : eco.id === 'soil' ? 'Soil' : 'Fermentation'}
              </button>
            ))}
          </div>
          <DepthToggle />
        </div>
      </div>

      {/* Centerpiece 3D viewport (100% unobstructed center, collapsible bottom dock) */}
      <ThreeEcosystemScene
        ecosystemId={ecosystemId}
        organisms={members}
        selectedOrganismId={selectedOrganismId}
        onSelectOrganism={openOrganism}
        onSwitchEcosystem={setEcosystemId}
      />

      {/* Plain-English story OR Deep Dive overview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-[#B6D6F2]/16">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-xl font-bold text-[#F1F7FB]">
            {depth === 'simple' ? 'How this world works' : 'Ecological context'}
          </h2>
          <p className="text-sm text-[#B6CBE0] leading-relaxed">
            {depth === 'simple' && simpleEco ? simpleEco.simpleOverview : ecosystem.overview}
          </p>
          {depth === 'deep' && (
            <p className="text-sm text-[#B6CBE0] leading-relaxed">
              {ecosystem.environmentalContext}
            </p>
          )}
          <div className="pt-3 grid grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-[#B6CBE0]">Typical temperature</p>
              <p className="text-[#F1F7FB] font-mono tabular-nums mt-0.5">{ecosystem.ambientConditions.tempRange}</p>
            </div>
            <div>
              <p className="text-[#B6CBE0]">Typical pH</p>
              <p className="text-[#F1F7FB] font-mono tabular-nums mt-0.5">{ecosystem.ambientConditions.phRange}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-xl font-bold text-[#F1F7FB]">
            {depth === 'simple' ? 'The 4-step cycle' : 'Nutrient cycling pathways'}
          </h2>
          {depth === 'simple' && simpleEco ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {simpleEco.simpleStory.map((step, i) => (
                <div key={step} className="mv-surface rounded-xl p-5 space-y-1.5">
                  <p className="text-xs font-mono text-[#5CE6C6] tabular-nums">0{i + 1}</p>
                  <p className="text-sm text-[#F1F7FB] leading-relaxed">{step}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {ecosystem.nutrientCycles.map((cycle) => (
                <div key={cycle.title} className="mv-surface rounded-xl p-5 space-y-2.5">
                  <h3 className="text-sm font-semibold text-[#F1F7FB]">{cycle.title}</h3>
                  <ol className="space-y-1.5">
                    {cycle.steps.map((step, idx) => (
                      <li key={step} className="text-sm text-[#B6CBE0] leading-relaxed flex gap-2.5">
                        <span className="font-mono text-xs text-[#5CE6C6] mt-0.5 shrink-0">{idx + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Clickable roster of organisms inside this ecosystem */}
      <section className="space-y-5 pt-6 border-t border-[#B6D6F2]/16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-[#F1F7FB]">Who lives here</h2>
            <p className="text-sm text-[#B6CBE0] mt-1">
              Click any card to focus on it in 3D and open its profile.
            </p>
          </div>
          {ecosystemId === 'freshwater' && (
            <Link
              to="/scenario-studio"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5CE6C6] hover:text-[#F1F7FB] transition-colors whitespace-nowrap"
            >
              Simulate this pond
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {members.map((org) => {
            const simple = SIMPLE_ORGANISMS[org.id];
            const isSelected = selectedOrganismId === org.id;
            return (
              <button
                key={org.id}
                type="button"
                onClick={() => openOrganism(org.id)}
                className={`rounded-xl p-5 text-left flex items-center gap-4 border transition-colors ${
                  isSelected
                    ? 'bg-[#223F63]/88 border-[#5CE6C6] shadow-[0_0_24px_-10px_rgba(92,230,198,0.45)]'
                    : 'mv-surface-interactive'
                }`}
              >
                <OrganismDiagram type={org.morphologyType} color={org.accentColor} size={62} className="shrink-0" />
                <div className="min-w-0 space-y-1">
                  <p className="text-xs text-[#B6CBE0]">{org.category} · {org.sizeRange}</p>
                  <p className="text-base font-semibold text-[#F1F7FB] truncate">
                    {depth === 'simple' && simple ? simple.nickname : org.scientificName}
                  </p>
                  <p className="text-xs text-[#B6CBE0] line-clamp-2 leading-relaxed">
                    {depth === 'simple' && simple ? simple.superpower : org.ecologicalRole}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Deep Dive abiotic factors & verified references */}
      {depth === 'deep' && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-6 border-t border-[#B6D6F2]/16">
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#F1F7FB]">Abiotic drivers</h2>
            <div className="space-y-3">
              {ecosystem.abioticComponents.map((ab) => (
                <div key={ab.label} className="pb-3 border-b border-[#B6D6F2]/14">
                  <p className="text-sm font-medium text-[#F1F7FB]">
                    {ab.label} <span className="text-xs text-[#B6CBE0] font-normal">· {ab.value}</span>
                  </p>
                  <p className="text-xs text-[#B6CBE0] mt-1 leading-relaxed">{ab.role}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-[#F1F7FB]">Key concepts & sources</h2>
            <div className="space-y-3">
              {ecosystem.keyConcepts.map((c) => (
                <div key={c.title} className="pb-3 border-b border-[#B6D6F2]/14">
                  <p className="text-sm font-medium text-[#F1F7FB]">{c.title}</p>
                  <p className="text-xs text-[#B6CBE0] mt-1 leading-relaxed">{c.summary}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 pt-2">
              {ecosystem.references.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5CE6C6] hover:text-[#F1F7FB]"
                >
                  <span>{ref.title}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
