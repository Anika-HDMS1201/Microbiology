import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpRight, Database } from 'lucide-react';
import {
  ORGANISMS,
  ORGANISM_CATEGORIES,
  type OrganismCategory,
  type OrganismProfile,
} from '../data/organisms';
import { OrganismDiagram } from '../components/OrganismDiagram';
import { OrganismDrawer } from '../components/OrganismDrawer';

export const OrganismDatabasePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<OrganismCategory | 'All'>('All');
  const [ecoFilter, setEcoFilter] = useState<'all' | 'freshwater' | 'soil' | 'fermentation'>('all');

  const initialSelected = useMemo(() => {
    const id = searchParams.get('selected');
    return id ? ORGANISMS.find((o) => o.id === id) || null : null;
  }, [searchParams]);

  const [selected, setSelected] = useState<OrganismProfile | null>(initialSelected);

  const openProfile = (org: OrganismProfile) => {
    setSelected(org);
    setSearchParams({ selected: org.id });
  };

  const closeProfile = () => {
    setSelected(null);
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ORGANISMS.filter((org) => {
      if (category !== 'All' && org.category !== category) return false;
      if (ecoFilter !== 'all' && !org.ecosystems.includes(ecoFilter)) return false;
      if (!q) return true;
      return (
        org.scientificName.toLowerCase().includes(q) ||
        org.commonName.toLowerCase().includes(q) ||
        org.ecologicalRole.toLowerCase().includes(q) ||
        org.habitat.toLowerCase().includes(q) ||
        org.metabolism.toLowerCase().includes(q) ||
        org.category.toLowerCase().includes(q) ||
        org.ncbiTaxId.includes(q)
      );
    });
  }, [query, category, ecoFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A98AE8]">
            Verified Taxonomic Library
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
            Microorganism Database
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#91A9B1] sm:text-base">
            Explore curated microorganism profiles spanning all major microbial groups. Each entry carries real NCBI Taxonomy IDs, morphological illustrations, metabolism, and ecological significance.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#101F2A] px-3.5 py-1.5 font-mono text-xs text-[#91A9B1]">
          <Database className="h-3.5 w-3.5 text-[#65DFBD]" />
          Showing {filtered.length} of {ORGANISMS.length} taxa
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-[#101F2A]/75 p-4 sm:p-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#91A9B1]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by scientific name, role, habitat, metabolism, or NCBI Taxon ID..."
              className="w-full rounded-xl border border-white/10 bg-[#07121C] py-2.5 pr-4 pl-10 text-sm text-[#E7F2F2] placeholder-[#91A9B1]/60 outline-none focus:border-[#65DFBD]/50"
            />
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#91A9B1]" />
            <select
              value={ecoFilter}
              onChange={(e) => setEcoFilter(e.target.value as typeof ecoFilter)}
              className="rounded-xl border border-white/10 bg-[#07121C] px-3 py-2.5 text-xs text-[#E7F2F2] outline-none focus:border-[#65DFBD]/50"
              aria-label="Filter by ecosystem"
            >
              <option value="all">All Ecosystems</option>
              <option value="freshwater">Freshwater Ecosystem</option>
              <option value="soil">Soil Ecosystem</option>
              <option value="fermentation">Fermentation Ecosystem</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {(['All', ...ORGANISM_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'bg-[#65DFBD] text-[#07121C]'
                  : 'border border-white/10 bg-[#07121C]/70 text-[#91A9B1] hover:border-[#65DFBD]/40 hover:text-[#E7F2F2]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#101F2A]/60 p-12 text-center">
          <p className="text-sm font-medium text-[#E7F2F2]">No organisms match your current search or filters.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
              setEcoFilter('all');
            }}
            className="mt-4 rounded-full border border-[#65DFBD]/40 bg-[#65DFBD]/12 px-4 py-1.5 text-xs font-medium text-[#65DFBD]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((org) => (
            <button
              key={org.id}
              type="button"
              onClick={() => openProfile(org)}
              className="group mv-card mv-card-hover flex h-full flex-col rounded-2xl p-5 text-left"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-2xl border border-white/8 bg-[#07121C] p-2">
                  <OrganismDiagram type={org.morphologyType} color={org.accentColor} size={72} />
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[10px] font-medium"
                    style={{ backgroundColor: `${org.accentColor}1C`, color: org.accentColor }}
                  >
                    {org.category}
                  </span>
                  <span className="font-mono text-[10px] text-[#91A9B1]">txid:{org.ncbiTaxId}</span>
                </div>
              </div>

              <h3 className="mt-4 text-lg font-semibold italic text-[#E7F2F2] group-hover:text-[#65DFBD] transition">
                {org.scientificName}
              </h3>
              <p className="text-xs font-medium text-[#5BA8B5]">{org.commonName}</p>
              <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#91A9B1]">{org.ecologicalRole}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {org.ecosystems.map((eco) => (
                  <span
                    key={eco}
                    className="rounded-md border border-white/8 bg-[#07121C]/70 px-2 py-0.5 text-[10px] capitalize text-[#91A9B1]"
                  >
                    {eco}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/8 pt-3 text-xs">
                <span className="text-[#91A9B1]">{org.sizeRange}</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#65DFBD]">
                  Inspect Profile <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      <OrganismDrawer organism={selected} onClose={closeProfile} />
    </div>
  );
};
