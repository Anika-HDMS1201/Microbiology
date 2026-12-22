import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  RESEARCH_CATEGORIES,
  RESEARCH_DISCOVERIES,
  type ResearchCategory,
} from '../data/research';
import { SIMPLE_RESEARCH } from '../data/simpleCopy';
import { useApp } from '../context/AppContext';
import { DepthToggle } from '../components/DepthToggle';

export const ResearchPage: React.FC = () => {
  const { depth } = useApp();
  const [category, setCategory] = useState<'All' | ResearchCategory>('All');

  const items =
    category === 'All'
      ? RESEARCH_DISCOVERIES
      : RESEARCH_DISCOVERIES.filter((r) => r.category === category);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm text-[#5CE6C6] font-medium">Research Discoveries</p>
          <h1 className="text-3xl lg:text-5xl font-bold text-[#F1F7FB] tracking-tight leading-tight">
            Real breakthroughs, simply told.
          </h1>
          <p className="text-base text-[#B6CBE0] leading-relaxed">
            Six verified peer-reviewed studies from Science, Nature, Nature Microbiology, and eLife.
          </p>
        </div>
        <DepthToggle />
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#162C47]/85 border border-[#B6D6F2]/20 w-fit">
        {(['All', ...RESEARCH_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
              category === cat ? 'bg-[#5CE6C6] text-[#0F2034]' : 'text-[#B6CBE0] hover:text-[#F1F7FB]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((entry) => {
          const s = SIMPLE_RESEARCH[entry.id];
          return (
            <article key={entry.id} className="mv-surface rounded-xl p-6 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <p className="text-xs text-[#B6CBE0]">
                  {entry.journal} · {entry.year} · {entry.category}
                </p>
                <h2 className="text-xl font-bold text-[#F1F7FB] leading-snug">
                  {depth === 'simple' && s ? s.shortTitle : entry.title}
                </h2>
                <p className="text-sm text-[#B6CBE0] leading-relaxed">
                  {depth === 'simple' && s ? s.plainSummary : entry.summary}
                </p>
                <p className="text-sm text-[#F1F7FB]/95 leading-relaxed pt-1">
                  <span className="text-[#5CE6C6] font-medium">Why it matters: </span>
                  {depth === 'simple' && s ? s.whyItMatters : entry.significance}
                </p>

                {depth === 'deep' && (
                  <div className="space-y-2 pt-3 border-t border-[#B6D6F2]/16">
                    <p className="text-xs text-[#B6CBE0]">
                      {entry.authors} · DOI: <span className="font-mono">{entry.doi}</span>
                    </p>
                    <ul className="space-y-1">
                      {entry.keyTakeaways.map((tk) => (
                        <li key={tk} className="text-xs text-[#B6CBE0] leading-relaxed">– {tk}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <a
                href={entry.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5CE6C6] hover:text-[#F1F7FB] transition-colors w-fit"
              >
                <span>Open original paper {entry.pmid ? `(PMID ${entry.pmid})` : ''}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </article>
          );
        })}
      </div>
    </div>
  );
};
