import React, { useEffect, useState } from 'react';
import { X, ExternalLink, Rotate3d, Layers } from 'lucide-react';
import { getOrganismById } from '../data/organisms';
import { ORGANISM_MEDIA } from '../data/organismMedia';
import { SIMPLE_ORGANISMS } from '../data/simpleCopy';
import { useApp } from '../context/AppContext';
import { Organism3DViewer } from './Organism3DViewer';
import { OrganismDiagram } from './OrganismDiagram';
import { DepthToggle } from './DepthToggle';

export const OrganismDrawer: React.FC = () => {
  const { selectedOrganismId, closeOrganism, depth } = useApp();
  const [viewMode, setViewMode] = useState<'3d' | 'diagram'>('3d');

  useEffect(() => {
    setViewMode('3d');
  }, [selectedOrganismId]);

  useEffect(() => {
    if (!selectedOrganismId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeOrganism();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedOrganismId, closeOrganism]);

  const organism = selectedOrganismId ? getOrganismById(selectedOrganismId) : undefined;
  if (!organism) return null;

  const simple = SIMPLE_ORGANISMS[organism.id];
  const media = ORGANISM_MEDIA[organism.id];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1A2B]/62 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={organism.scientificName}
      onClick={closeOrganism}
    >
      <div
        className="relative flex flex-col w-full max-w-lg h-full bg-[#18304D]/96 backdrop-blur-md border-l border-[#B6D6F2]/20 overflow-y-auto shadow-[0_0_60px_-15px_rgba(6,16,30,0.75)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-[#162C47]/95 border-b border-[#B6D6F2]/18">
          <div className="min-w-0">
            <p className="text-xs text-[#B6CBE0] truncate">
              {organism.category} · {organism.sizeRange}
            </p>
            <h2 className="text-lg font-bold text-[#F1F7FB] truncate">
              {depth === 'simple' && simple ? simple.nickname : organism.scientificName}
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <DepthToggle compact />
            <button
              type="button"
              onClick={closeOrganism}
              aria-label="Close organism panel"
              className="p-2 rounded-lg text-[#B6CBE0] hover:text-[#F1F7FB] hover:bg-[#223F63] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Interactive viewer switcher */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs italic text-[#B6CBE0] truncate">
                {organism.scientificName} · {organism.commonName}
              </p>
              <div className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[#122338] border border-[#2E4F73] shrink-0">
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    viewMode === '3d' ? 'bg-[#223F63] text-[#5CE6C6]' : 'text-[#B6CBE0] hover:text-[#F1F7FB]'
                  }`}
                >
                  <Rotate3d className="w-3.5 h-3.5" />
                  3D Model
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('diagram')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    viewMode === 'diagram' ? 'bg-[#223F63] text-[#5CE6C6]' : 'text-[#B6CBE0] hover:text-[#F1F7FB]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Diagram
                </button>
              </div>
            </div>

            {viewMode === '3d' ? (
              <Organism3DViewer organism={organism} />
            ) : (
              <div className="flex flex-col items-center justify-center h-60 rounded-xl border border-[#2E4F73] bg-[#132B46] p-4">
                <OrganismDiagram type={organism.morphologyType} color={organism.accentColor} size={156} />
                <p className="text-xs text-[#B6CBE0] mt-2 text-center">
                  Simplified illustration — not to microscopic scale
                </p>
              </div>
            )}
          </div>

          {depth === 'simple' && simple ? (
            <>
              <div className="space-y-2">
                <p className="text-xs font-medium text-[#5CE6C6]">Superpower</p>
                <p className="text-lg font-semibold text-[#F1F7FB] leading-snug">{simple.superpower}</p>
                <p className="text-sm text-[#B6CBE0] leading-relaxed">{simple.simpleRole}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#B6D6F2]/16">
                <div>
                  <p className="text-xs text-[#B6CBE0]">Where it lives</p>
                  <p className="mt-1 text-sm text-[#F1F7FB]">{simple.whereItLives}</p>
                </div>
                <div>
                  <p className="text-xs text-[#B6CBE0]">What it feeds on</p>
                  <p className="mt-1 text-sm text-[#F1F7FB]">{simple.howItEats}</p>
                </div>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-[#B6D6F2]/16">
                <h3 className="text-sm font-semibold text-[#F1F7FB]">Quick facts</h3>
                <ul className="space-y-2">
                  {simple.simpleFacts.map((fact) => (
                    <li key={fact} className="text-sm text-[#B6CBE0] leading-relaxed flex gap-2.5">
                      <span className="text-[#5CE6C6] shrink-0" aria-hidden="true">–</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg bg-[#1B3250]/85 border border-[#B6D6F2]/18 p-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#F1F7FB]">Want the full science?</p>
                  <p className="text-xs text-[#B6CBE0] mt-0.5">
                    Flip to Deep Dive for taxonomy, cell anatomy, and references.
                  </p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <h3 className="text-sm font-semibold text-[#F1F7FB]">Ecological role</h3>
                <p className="text-sm text-[#B6CBE0] leading-relaxed">{organism.ecologicalRole}</p>
                <p className="text-sm text-[#B6CBE0] leading-relaxed">{organism.ecologicalImportance}</p>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-4 border-t border-[#B6D6F2]/16 text-sm">
                <div>
                  <p className="text-xs text-[#B6CBE0]">Oxygen</p>
                  <p className="text-[#F1F7FB] mt-0.5">{organism.oxygenRequirement}</p>
                </div>
                <div>
                  <p className="text-xs text-[#B6CBE0]">Temperature</p>
                  <p className="text-[#F1F7FB] font-mono tabular-nums mt-0.5">{organism.optimalTempC}</p>
                </div>
                <div>
                  <p className="text-xs text-[#B6CBE0]">Optimal pH</p>
                  <p className="text-[#F1F7FB] font-mono tabular-nums mt-0.5">{organism.optimalPh}</p>
                </div>
                <div>
                  <p className="text-xs text-[#B6CBE0]">NCBI TaxID</p>
                  <p className="text-[#5CE6C6] font-mono tabular-nums mt-0.5">{organism.ncbiTaxId}</p>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-[#B6D6F2]/16">
                <h3 className="text-sm font-semibold text-[#F1F7FB]">Cell structure & metabolism</h3>
                <p className="text-sm text-[#B6CBE0] leading-relaxed">{organism.cellStructure}</p>
                <p className="text-sm text-[#B6CBE0] leading-relaxed">{organism.metabolism}</p>
              </div>

              {media && media.anatomyParts.length > 0 && (
                <div className="space-y-2.5 pt-4 border-t border-[#B6D6F2]/16">
                  <h3 className="text-sm font-semibold text-[#F1F7FB]">3D model parts</h3>
                  <div className="space-y-2">
                    {media.anatomyParts.map((part) => (
                      <div key={part.name} className="text-sm leading-relaxed">
                        <span className="font-medium text-[#F1F7FB]">{part.name}</span>
                        <span className="text-[#B6CBE0]"> — {part.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2 pt-4 border-t border-[#B6D6F2]/16">
                <h3 className="text-sm font-semibold text-[#F1F7FB]">Classification</h3>
                <p className="text-xs text-[#B6CBE0] leading-relaxed">
                  {organism.classification.domain} / {organism.classification.phylum} /{' '}
                  {organism.classification.class} / {organism.classification.order} /{' '}
                  {organism.classification.family} / <span className="italic text-[#F1F7FB]">{organism.classification.genus}</span>
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-[#B6D6F2]/16">
                <h3 className="text-sm font-semibold text-[#F1F7FB]">Key interactions</h3>
                <ul className="space-y-1.5">
                  {organism.interactions.map((item) => (
                    <li key={item} className="text-sm text-[#B6CBE0] leading-relaxed">
                      – {item}
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}

          {/* Always show verified source links cleanly */}
          <div className="space-y-2 pt-4 border-t border-[#B6D6F2]/16">
            <h3 className="text-xs font-semibold text-[#B6CBE0]">Verified scientific sources</h3>
            <div className="flex flex-col gap-2">
              {organism.references.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 text-sm text-[#5CE6C6] hover:text-[#F1F7FB] transition-colors"
                >
                  <span className="truncate">{ref.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              ))}
            </div>
            <p className="text-[11px] text-[#B6CBE0]/80 pt-1">
              Educational reference only. No culturing or propagation instructions are provided.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
