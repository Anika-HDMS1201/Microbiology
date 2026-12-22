import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { ORGANISMS, ORGANISM_CATEGORIES, type OrganismCategory } from '../data/organisms';
import { SIMPLE_ORGANISMS } from '../data/simpleCopy';
import { useApp } from '../context/AppContext';
import { OrganismDiagram } from '../components/OrganismDiagram';
import { DepthToggle } from '../components/DepthToggle';

export const OrganismDatabasePage: React.FC = () => {
  const { depth, openOrganism } = useApp();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | OrganismCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ORGANISMS.filter((org) => {
      if (activeCategory !== 'All' && org.category !== activeCategory) return false;
      if (!q) return true;
      const simple = SIMPLE_ORGANISMS[org.id];
      return (
        org.scientificName.toLowerCase().includes(q) ||
        org.commonName.toLowerCase().includes(q) ||
        org.category.toLowerCase().includes(q) ||
        org.ecologicalRole.toLowerCase().includes(q) ||
        (simple?.nickname.toLowerCase().includes(q) ?? false) ||
        (simple?.superpower.toLowerCase().includes(q) ?? false)
      );
    });
  }, [query, activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm text-[#5CE6C6] font-medium">Microorganism Library</p>
          <h1 className="text-3xl lg:text-5xl font-bold text-[#F1F7FB] tracking-tight leading-tight">
            Meet the invisible builders.
          </h1>
          <p className="text-base text-[#B6CBE0] leading-relaxed">
            {depth === 'simple'
              ? 'Click any microbe to spin its 3D model and see its job in plain English.'
              : 'Search verified bacterial, fungal, algal, protozoan, archaeal, and viral profiles with NCBI Taxonomy IDs.'}
          </p>
        </div>
        <DepthToggle />
      </div>

      {/* Filter toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#B6D6F2]/16">
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#162C47]/85 border border-[#B6D6F2]/20">
          {(['All', ...ORGANISM_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeCategory === cat
                  ? 'bg-[#5CE6C6] text-[#0F2034]'
                  : 'text-[#B6CBE0] hover:text-[#F1F7FB]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#B6CBE0] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, job, or type..."
            aria-label="Search microorganisms"
            className="w-full rounded-lg bg-[#162C47]/85 border border-[#B6D6F2]/20 pl-10 pr-4 py-2 text-sm text-[#F1F7FB] placeholder:text-[#B6CBE0]/65 focus:border-[#5CE6C6] outline-none"
          />
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs text-[#B6CBE0] tabular-nums">
        Showing {filtered.length} of {ORGANISMS.length} organisms
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mv-surface rounded-xl p-12 text-center space-y-3">
          <p className="text-base font-semibold text-[#F1F7FB]">No matching microbes found</p>
          <p className="text-sm text-[#B6CBE0]">Try a simpler word or clear the category filter.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('All');
            }}
            className="mt-2 px-4 py-2 rounded-lg bg-[#5CE6C6] text-[#0F2034] text-xs font-semibold hover:bg-[#7CECD2] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((org) => {
            const simple = SIMPLE_ORGANISMS[org.id];
            return (
              <button
                key={org.id}
                type="button"
                onClick={() => openOrganism(org.id)}
                className="mv-surface-interactive rounded-xl p-6 text-left flex flex-col gap-5 h-full group"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs text-[#B6CBE0] truncate">
                      {org.category} · {org.sizeRange}
                    </p>
                    <h2 className="text-lg font-bold text-[#F1F7FB] group-hover:text-[#5CE6C6] transition-colors leading-snug">
                      {depth === 'simple' && simple ? simple.nickname : org.scientificName}
                    </h2>
                    <p className="text-xs italic text-[#B6CBE0] truncate">
                      {depth === 'simple' ? org.scientificName : org.commonName}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <OrganismDiagram type={org.morphologyType} color={org.accentColor} size={68} />
                  </div>
                </div>

                <p className="text-sm text-[#B6CBE0] leading-relaxed flex-1">
                  {depth === 'simple' && simple ? simple.superpower : org.ecologicalRole}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[#B6D6F2]/16 text-xs">
                  <span className="text-[#B6CBE0] capitalize">
                    {org.ecosystems.join(' · ')}
                  </span>
                  <span className="font-medium text-[#5CE6C6] whitespace-nowrap">
                    Inspect in 3D →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
