import React, { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Droplets,
  Sprout,
  FlaskConical,
  ExternalLink,
  Thermometer,
  Wind,
  Zap,
  ArrowRight,
  Box,
  LayoutGrid,
} from 'lucide-react';
import { ECOSYSTEMS, type EcosystemId } from '../data/ecosystems';
import { getOrganismsByEcosystem, type OrganismProfile } from '../data/organisms';
import { ThreeEcosystemScene } from '../components/ThreeEcosystemScene';
import { OrganismDiagram } from '../components/OrganismDiagram';
import { OrganismDrawer } from '../components/OrganismDrawer';

const ECO_ICONS: Record<EcosystemId, React.ReactNode> = {
  freshwater: <Droplets className="h-4 w-4" />,
  soil: <Sprout className="h-4 w-4" />,
  fermentation: <FlaskConical className="h-4 w-4" />,
};

export const EcosystemExplorerPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialEnv = (searchParams.get('env') as EcosystemId) || 'freshwater';
  const activeId: EcosystemId = ECOSYSTEMS.some((e) => e.id === initialEnv) ? initialEnv : 'freshwater';

  const [viewMode, setViewMode] = useState<'3d' | 'cards'>('3d');
  const [selectedOrganism, setSelectedOrganism] = useState<OrganismProfile | null>(null);

  const ecosystem = useMemo(
    () => ECOSYSTEMS.find((e) => e.id === activeId) || ECOSYSTEMS[0],
    [activeId],
  );
  const organisms = useMemo(() => getOrganismsByEcosystem(activeId), [activeId]);

  const handleSelectEnv = (id: EcosystemId) => {
    setSearchParams({ env: id });
    setSelectedOrganism(null);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#65DFBD]">
            Interactive Environment Explorer
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
            Ecosystem Explorer
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#91A9B1] sm:text-base">
            Switch between Freshwater, Soil, and Fermentation ecosystems. Rotate the 3D habitat and click any microorganism to inspect its taxonomy, metabolism, and ecological relationships.
          </p>
        </div>

        {/* View Toggle */}
        <div className="inline-flex rounded-full border border-white/12 bg-[#101F2A] p-1">
          <button
            type="button"
            onClick={() => setViewMode('3d')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              viewMode === '3d' ? 'bg-[#65DFBD] text-[#07121C]' : 'text-[#91A9B1] hover:text-[#E7F2F2]'
            }`}
          >
            <Box className="h-3.5 w-3.5" /> 3D Scene
          </button>
          <button
            type="button"
            onClick={() => setViewMode('cards')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              viewMode === 'cards' ? 'bg-[#65DFBD] text-[#07121C]' : 'text-[#91A9B1] hover:text-[#E7F2F2]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" /> Gallery View
          </button>
        </div>
      </div>

      {/* Ecosystem Switcher Tabs */}
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        {ECOSYSTEMS.map((eco) => {
          const isActive = eco.id === activeId;
          return (
            <button
              key={eco.id}
              type="button"
              onClick={() => handleSelectEnv(eco.id)}
              className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition ${
                isActive
                  ? 'border-[#65DFBD]/50 bg-[#142836] shadow-[0_12px_36px_-18px_rgba(101,223,189,0.35)]'
                  : 'border-white/10 bg-[#101F2A]/70 hover:border-white/25'
              }`}
            >
              <span
                className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                style={{
                  borderColor: `${eco.accentColor}44`,
                  backgroundColor: `${eco.accentColor}1A`,
                  color: eco.accentColor,
                }}
              >
                {ECO_ICONS[eco.id]}
              </span>
              <div>
                <div className="text-sm font-semibold text-[#E7F2F2]">{eco.name}</div>
                <div className="mt-0.5 text-[11px] text-[#91A9B1]">{eco.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Ecosystem Stage */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {viewMode === '3d' ? (
            <ThreeEcosystemScene
              ecosystemId={activeId}
              organisms={organisms}
              selectedOrganismId={selectedOrganism?.id}
              onSelectOrganism={setSelectedOrganism}
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {organisms.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => setSelectedOrganism(org)}
                  className="mv-card mv-card-hover flex items-start gap-4 rounded-2xl p-4 text-left"
                >
                  <div className="shrink-0 rounded-xl border border-white/8 bg-[#07121C] p-1">
                    <OrganismDiagram type={org.morphologyType} color={org.accentColor} size={64} />
                  </div>
                  <div>
                    <span
                      className="inline-block rounded-full px-2 py-0.5 text-[10px] font-medium"
                      style={{ backgroundColor: `${org.accentColor}1A`, color: org.accentColor }}
                    >
                      {org.category}
                    </span>
                    <div className="mt-1 text-sm font-semibold italic text-[#E7F2F2]">
                      {org.scientificName}
                    </div>
                    <div className="text-[11px] text-[#5BA8B5]">{org.commonName}</div>
                    <p className="mt-1.5 text-xs text-[#91A9B1]">{org.ecologicalRole}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Quick organism selection strip beneath 3D scene */}
          <div className="mt-5">
            <div className="mb-2.5 flex items-center justify-between text-xs text-[#91A9B1]">
              <span className="font-mono uppercase tracking-wider">
                Associated Organisms ({organisms.length}) — Click to open profile
              </span>
              {activeId === 'freshwater' && (
                <Link
                  to="/scenario-studio"
                  className="inline-flex items-center gap-1 font-medium text-[#65DFBD] hover:underline"
                >
                  Simulate this ecosystem <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {organisms.map((org) => (
                <button
                  key={org.id}
                  type="button"
                  onClick={() => setSelectedOrganism(org)}
                  className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                    selectedOrganism?.id === org.id
                      ? 'border-[#65DFBD]/60 bg-[#142836]'
                      : 'border-white/10 bg-[#101F2A]/75 hover:border-[#65DFBD]/35'
                  }`}
                >
                  <div className="shrink-0 rounded-lg border border-white/5 bg-[#07121C] p-1">
                    <OrganismDiagram type={org.morphologyType} color={org.accentColor} size={42} />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold italic text-[#E7F2F2]">
                      {org.scientificName}
                    </div>
                    <div className="truncate text-[10px] text-[#91A9B1]">{org.category} · {org.commonName}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Context Panel */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="mv-card rounded-2xl p-5">
            <h2 className="text-lg font-semibold text-[#E7F2F2]">{ecosystem.name}</h2>
            <p className="mt-2 text-xs leading-relaxed text-[#91A9B1]">{ecosystem.overview}</p>
            <p className="mt-3 text-xs leading-relaxed text-[#91A9B1]">{ecosystem.environmentalContext}</p>

            <div className="mt-5 grid grid-cols-2 gap-2.5 text-[11px]">
              <div className="rounded-xl border border-white/6 bg-[#07121C]/70 p-2.5">
                <div className="flex items-center gap-1 text-[#91A9B1]">
                  <Thermometer className="h-3 w-3 text-[#E9B872]" /> Temperature
                </div>
                <div className="mt-1 font-medium text-[#E7F2F2]">{ecosystem.ambientConditions.tempRange}</div>
              </div>
              <div className="rounded-xl border border-white/6 bg-[#07121C]/70 p-2.5">
                <div className="flex items-center gap-1 text-[#91A9B1]">
                  <Droplets className="h-3 w-3 text-[#5BA8B5]" /> pH Range
                </div>
                <div className="mt-1 font-medium text-[#E7F2F2]">{ecosystem.ambientConditions.phRange}</div>
              </div>
              <div className="col-span-2 rounded-xl border border-white/6 bg-[#07121C]/70 p-2.5">
                <div className="flex items-center gap-1 text-[#91A9B1]">
                  <Wind className="h-3 w-3 text-[#A98AE8]" /> Oxygen Profile
                </div>
                <div className="mt-1 font-medium text-[#E7F2F2]">{ecosystem.ambientConditions.oxygenProfile}</div>
              </div>
              <div className="col-span-2 rounded-xl border border-white/6 bg-[#07121C]/70 p-2.5">
                <div className="flex items-center gap-1 text-[#91A9B1]">
                  <Zap className="h-3 w-3 text-[#65DFBD]" /> Primary Energy Source
                </div>
                <div className="mt-1 font-medium text-[#E7F2F2]">{ecosystem.ambientConditions.primaryEnergy}</div>
              </div>
            </div>
          </div>

          <div className="mv-card rounded-2xl p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#65DFBD]">
              Abiotic Components
            </h3>
            <div className="mt-3 space-y-2.5">
              {ecosystem.abioticComponents.map((ab) => (
                <div key={ab.label} className="rounded-xl border border-white/6 bg-[#07121C]/65 p-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#E7F2F2]">{ab.label}</span>
                    <span className="font-mono text-[10px] text-[#5BA8B5]">{ab.value}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#91A9B1]">{ab.role}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Nutrient Cycling & Scientific Concepts */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="mv-card rounded-2xl p-6">
          <h3 className="text-base font-semibold text-[#E7F2F2]">Biogeochemical &amp; Nutrient Cycling</h3>
          <div className="mt-4 space-y-5">
            {ecosystem.nutrientCycles.map((cycle) => (
              <div key={cycle.title}>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#65DFBD]">
                  {cycle.title}
                </div>
                <ol className="mt-2.5 space-y-2">
                  {cycle.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#91A9B1]">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#65DFBD]/35 bg-[#65DFBD]/10 font-mono text-[10px] text-[#65DFBD]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        <div className="mv-card flex flex-col justify-between rounded-2xl p-6">
          <div>
            <h3 className="text-base font-semibold text-[#E7F2F2]">Core Scientific Concepts</h3>
            <div className="mt-4 space-y-3">
              {ecosystem.keyConcepts.map((c) => (
                <div key={c.title} className="rounded-xl border border-white/8 bg-[#07121C]/65 p-3.5">
                  <div className="text-sm font-medium text-[#E7F2F2]">{c.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[#91A9B1]">{c.summary}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#91A9B1]">
              <strong className="text-[#E7F2F2]">Ecological Importance: </strong>
              {ecosystem.ecologicalSignificance}
            </p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#91A9B1]">
              Reliable Scientific References
            </div>
            <div className="flex flex-wrap gap-2">
              {ecosystem.references.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#07121C]/75 px-3 py-1.5 text-[11px] text-[#65DFBD] hover:border-[#65DFBD]/45"
                >
                  {ref.title}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Organism Profile Slide-Over */}
      <OrganismDrawer organism={selectedOrganism} onClose={() => setSelectedOrganism(null)} />
    </div>
  );
};
