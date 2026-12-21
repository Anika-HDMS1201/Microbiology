import React, { useEffect } from 'react';
import { X, ExternalLink, Thermometer, Droplets, Wind, Layers, Sparkles, GitBranch } from 'lucide-react';
import type { OrganismProfile } from '../data/organisms';
import { OrganismDiagram } from './OrganismDiagram';

interface OrganismDrawerProps {
  organism: OrganismProfile | null;
  onClose: () => void;
}

export const OrganismDrawer: React.FC<OrganismDrawerProps> = ({ organism, onClose }) => {
  useEffect(() => {
    if (!organism) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [organism, onClose]);

  if (!organism) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#040B11]/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${organism.scientificName} profile`}
    >
      <div
        className="relative h-full w-full max-w-xl overflow-y-auto border-l border-white/10 bg-[#0A1722] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                style={{
                  borderColor: `${organism.accentColor}44`,
                  backgroundColor: `${organism.accentColor}16`,
                  color: organism.accentColor,
                }}
              >
                {organism.category}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-[#91A9B1]">
                NCBI txid:{organism.ncbiTaxId}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-bold italic tracking-tight text-[#E7F2F2]">
              {organism.scientificName}
            </h2>
            <p className="mt-0.5 text-sm text-[#91A9B1]">{organism.commonName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-[#91A9B1] transition hover:border-[#65DFBD]/40 hover:text-[#E7F2F2]"
            aria-label="Close organism panel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Visual + Quick Specs */}
        <div className="mt-6 flex flex-col items-center gap-5 rounded-2xl border border-white/10 bg-[#101F2A]/75 p-5 sm:flex-row">
          <div className="shrink-0 rounded-2xl border border-white/10 bg-[#07121C] p-3">
            <OrganismDiagram type={organism.morphologyType} color={organism.accentColor} size={116} />
          </div>
          <div className="grid w-full grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-white/5 bg-[#07121C]/70 p-2.5">
              <div className="flex items-center gap-1.5 text-[#91A9B1]">
                <Layers className="h-3.5 w-3.5 text-[#65DFBD]" /> Size Range
              </div>
              <div className="mt-1 font-medium text-[#E7F2F2]">{organism.sizeRange}</div>
            </div>
            <div className="rounded-xl border border-white/5 bg-[#07121C]/70 p-2.5">
              <div className="flex items-center gap-1.5 text-[#91A9B1]">
                <Thermometer className="h-3.5 w-3.5 text-[#E9B872]" /> Temp. Opt.
              </div>
              <div className="mt-1 font-medium text-[#E7F2F2]">{organism.optimalTempC}</div>
            </div>
            <div className="rounded-xl border border-white/5 bg-[#07121C]/70 p-2.5">
              <div className="flex items-center gap-1.5 text-[#91A9B1]">
                <Droplets className="h-3.5 w-3.5 text-[#5BA8B5]" /> pH Range
              </div>
              <div className="mt-1 font-medium text-[#E7F2F2]">{organism.optimalPh}</div>
            </div>
            <div className="rounded-xl border border-white/5 bg-[#07121C]/70 p-2.5">
              <div className="flex items-center gap-1.5 text-[#91A9B1]">
                <Wind className="h-3.5 w-3.5 text-[#A98AE8]" /> Oxygen
              </div>
              <div className="mt-1 font-medium text-[#E7F2F2]">{organism.oxygenRequirement}</div>
            </div>
          </div>
        </div>

        {/* Ecological Role */}
        <section className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#65DFBD]">Ecological Role</h3>
          <p className="mt-2 text-sm font-medium text-[#E7F2F2]">{organism.ecologicalRole}</p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#91A9B1]">{organism.ecologicalImportance}</p>
        </section>

        {/* Biological Classification */}
        <section className="mt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#65DFBD]">
            Biological Classification
          </h3>
          <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs sm:grid-cols-3">
            {Object.entries(organism.classification).map(([rank, val]) => (
              <div key={rank} className="rounded-xl border border-white/8 bg-[#101F2A]/65 p-2.5">
                <div className="text-[10px] uppercase tracking-wider text-[#91A9B1]">{rank}</div>
                <div className="mt-0.5 font-medium text-[#E7F2F2]">{val}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Structure & Metabolism */}
        <div className="mt-6 space-y-4">
          <div className="rounded-xl border border-white/8 bg-[#101F2A]/50 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#5BA8B5]">
              Morphology &amp; Cell Structure
            </h4>
            <p className="mt-1.5 text-xs font-medium text-[#E7F2F2]">{organism.morphology}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#91A9B1]">{organism.cellStructure}</p>
          </div>

          <div className="rounded-xl border border-white/8 bg-[#101F2A]/50 p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A98AE8]">
              Habitat &amp; Metabolism
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#91A9B1]">
              <strong className="text-[#E7F2F2]">Habitat:</strong> {organism.habitat}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#91A9B1]">
              <strong className="text-[#E7F2F2]">Metabolism:</strong> {organism.metabolism}
            </p>
          </div>
        </div>

        {/* Ecological Interactions */}
        <section className="mt-6">
          <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#65DFBD]">
            <GitBranch className="h-3.5 w-3.5" /> Key Ecological Interactions
          </h3>
          <ul className="mt-2.5 space-y-2">
            {organism.interactions.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-[#91A9B1]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65DFBD]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Key Scientific Facts */}
        <section className="mt-6">
          <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E9B872]">
            <Sparkles className="h-3.5 w-3.5" /> Notable Facts
          </h3>
          <ul className="mt-2.5 space-y-2">
            {organism.keyFacts.map((fact, i) => (
              <li key={i} className="rounded-xl border border-white/8 bg-[#101F2A]/45 px-3.5 py-2.5 text-xs leading-relaxed text-[#E7F2F2]">
                {fact}
              </li>
            ))}
          </ul>
        </section>

        {/* References */}
        <section className="mt-6 border-t border-white/10 pt-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#91A9B1]">
            Verified Scientific Sources
          </h3>
          <div className="mt-2.5 space-y-2">
            {organism.references.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#101F2A]/60 px-3.5 py-2.5 text-xs transition hover:border-[#65DFBD]/40 hover:bg-[#142836]"
              >
                <div>
                  <div className="font-medium text-[#E7F2F2]">{ref.title}</div>
                  <div className="text-[11px] text-[#91A9B1]">{ref.source}</div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#65DFBD]" />
              </a>
            ))}
          </div>
          <p className="mt-4 text-[11px] text-[#91A9B1]/80">
            Educational notice: Illustrations are conceptual diagrams rendered in SVG—not literal micrographs. No culturing or propagation protocols are provided.
          </p>
        </section>
      </div>
    </div>
  );
};
