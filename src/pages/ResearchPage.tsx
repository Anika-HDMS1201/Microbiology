import React, { useMemo, useState } from 'react';
import { ExternalLink, BookOpen, Search, Sparkles } from 'lucide-react';
import {
  RESEARCH_CATEGORIES,
  RESEARCH_DISCOVERIES,
  type ResearchCategory,
} from '../data/research';

export const ResearchPage: React.FC = () => {
  const [category, setCategory] = useState<'All' | ResearchCategory>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESEARCH_DISCOVERIES.filter((entry) => {
      if (category !== 'All' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.journal.toLowerCase().includes(q) ||
        entry.authors.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div>
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#E9B872]">
          Verified Peer-Reviewed Literature
        </span>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
          Research Discoveries
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#91A9B1] sm:text-base">
          Curated, real microbiology studies from leading journals including <em>Science</em>, <em>Nature</em>, <em>Nature Microbiology</em>, and <em>eLife</em>. Every link directs to a real PubMed record or DOI.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 space-y-3 rounded-2xl border border-white/10 bg-[#101F2A]/75 p-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#91A9B1]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search discoveries by keyword, author, or journal..."
            className="w-full rounded-xl border border-white/10 bg-[#07121C] py-2.5 pr-4 pl-10 text-sm text-[#E7F2F2] placeholder-[#91A9B1]/60 outline-none focus:border-[#E9B872]/50"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {(['All', ...RESEARCH_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                category === cat
                  ? 'bg-[#E9B872] text-[#07121C]'
                  : 'border border-white/10 bg-[#07121C] text-[#91A9B1] hover:text-[#E7F2F2]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Entries */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((paper) => (
          <article key={paper.id} className="mv-card flex flex-col rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="rounded-full bg-[#E9B872]/16 px-2.5 py-0.5 font-medium text-[#E9B872]">
                {paper.category}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[#91A9B1]">
                <BookOpen className="h-3.5 w-3.5 text-[#65DFBD]" />
                {paper.journal} · {paper.year}
              </span>
            </div>

            <h2 className="mt-4 text-lg font-semibold leading-snug text-[#E7F2F2]">
              {paper.title}
            </h2>
            <p className="mt-1 text-xs text-[#5BA8B5]">{paper.authors}</p>

            <p className="mt-3 text-sm leading-relaxed text-[#91A9B1]">{paper.summary}</p>

            <div className="mt-4 rounded-xl border border-white/8 bg-[#07121C]/70 p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#65DFBD]">
                <Sparkles className="h-3.5 w-3.5" /> Scientific Significance
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#E7F2F2]/90">
                {paper.significance}
              </p>
            </div>

            <ul className="mt-4 space-y-1.5 text-xs text-[#91A9B1]">
              {paper.keyTakeaways.map((t, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A98AE8]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-4 text-xs">
              <div className="font-mono text-[10px] text-[#91A9B1]">
                DOI: {paper.doi}
                {paper.pmid ? ` · PMID: ${paper.pmid}` : ''}
              </div>
              <a
                href={paper.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#65DFBD]/35 bg-[#65DFBD]/10 px-3.5 py-1.5 text-xs font-medium text-[#65DFBD] hover:bg-[#65DFBD]/20"
              >
                Read Publication <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
