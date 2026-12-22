import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ECOSYSTEMS } from '../data/ecosystems';
import { ORGANISMS } from '../data/organisms';
import { RESEARCH_DISCOVERIES } from '../data/research';
import { SIMPLE_ECOSYSTEMS, SIMPLE_ORGANISMS, SIMPLE_RESEARCH } from '../data/simpleCopy';
import { useApp } from '../context/AppContext';
import { HeroMicroCanvas } from '../components/HeroMicroCanvas';
import { OrganismDiagram } from '../components/OrganismDiagram';
import { DepthToggle } from '../components/DepthToggle';

const FEATURED_IDS = [
  'chlamydomonas-reinhardtii',
  'paramecium-caudatum',
  'saccharomyces-cerevisiae',
  'escherichia-phage-t4',
];

export const HomePage: React.FC = () => {
  const { depth, openOrganism } = useApp();
  const featuredOrganisms = FEATURED_IDS.map((id) => ORGANISMS.find((o) => o.id === id)).filter(Boolean) as typeof ORGANISMS;

  return (
    <div className="mv-grid-bg">
      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-[#5CE6C6]">
                A digital world of microbial life.
              </p>
              <DepthToggle compact />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#F1F7FB] leading-[1.08] tracking-tight">
              Explore Life Beyond the Visible World.
            </h1>

            <p className="text-base lg:text-lg text-[#B6CBE0] leading-relaxed max-w-xl">
              Enter a living digital ecosystem. Discover microorganisms, explore biological relationships and investigate how microscopic environments change.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/ecosystems"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#5CE6C6] text-[#0F2034] text-sm font-semibold hover:bg-[#7CECD2] transition-colors whitespace-nowrap shadow-[0_0_24px_-6px_rgba(92,230,198,0.55)]"
              >
                Enter the Ecosystem
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/scenario-studio"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#B6D6F2]/22 bg-[#1B3250]/72 backdrop-blur-md text-[#F1F7FB] text-sm font-medium hover:border-[#5CE6C6]/50 hover:bg-[#223F63]/82 transition-colors whitespace-nowrap"
              >
                Explore Scenario Studio
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[360px] lg:min-h-[460px]">
            <HeroMicroCanvas />
          </div>
        </div>
      </section>

      {/* 1. ENTER A MICROBIAL WORLD */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-t border-[#B6D6F2]/16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#F1F7FB]">01. Enter a Microbial World</h2>
            <p className="text-sm text-[#B6CBE0]">Orbit three interactive 3D habitats and click any microbe to inspect it.</p>
          </div>
          <Link to="/ecosystems" className="text-sm font-medium text-[#5CE6C6] hover:text-[#F1F7FB] whitespace-nowrap">
            Open 3D Explorer →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ECOSYSTEMS.map((eco) => {
            const s = SIMPLE_ECOSYSTEMS[eco.id];
            return (
              <Link
                key={eco.id}
                to="/ecosystems"
                className="mv-surface-interactive rounded-xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2">
                  <p className="text-xs text-[#B6CBE0]">
                    {eco.organismIds.length} organisms · 3D interactive
                  </p>
                  <h3 className="text-xl font-bold text-[#F1F7FB]">
                    {depth === 'simple' && s ? s.label : eco.name}
                  </h3>
                  <p className="text-sm text-[#B6CBE0] leading-relaxed">
                    {depth === 'simple' && s ? s.shortHook : eco.tagline}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#5CE6C6]">Explore habitat →</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 2. DISCOVER MICROORGANISMS */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-t border-[#B6D6F2]/16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#F1F7FB]">02. Discover Microorganisms</h2>
            <p className="text-sm text-[#B6CBE0]">Tap any card to spin its 3D model and read what it does.</p>
          </div>
          <Link to="/organisms" className="text-sm font-medium text-[#5CE6C6] hover:text-[#F1F7FB] whitespace-nowrap">
            Browse all {ORGANISMS.length} →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredOrganisms.map((org) => {
            const s = SIMPLE_ORGANISMS[org.id];
            return (
              <button
                key={org.id}
                type="button"
                onClick={() => openOrganism(org.id)}
                className="mv-surface-interactive rounded-xl p-5 text-left flex flex-col items-start gap-4"
              >
                <OrganismDiagram type={org.morphologyType} color={org.accentColor} size={76} />
                <div className="space-y-1">
                  <p className="text-xs text-[#B6CBE0]">{org.category} · {org.sizeRange}</p>
                  <h3 className="text-base font-bold text-[#F1F7FB]">
                    {depth === 'simple' && s ? s.nickname : org.scientificName}
                  </h3>
                  <p className="text-xs text-[#B6CBE0] leading-relaxed">
                    {depth === 'simple' && s ? s.superpower : org.ecologicalRole}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3, 4, 5. RELATIONSHIPS · SCENARIO STUDIO · MICRO DATA */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-t border-[#B6D6F2]/16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Link to="/relationships" className="mv-surface-interactive rounded-xl p-7 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <p className="text-xs font-mono text-[#B698F5]">03</p>
              <h2 className="text-xl font-bold text-[#F1F7FB]">Explore Microbial Relationships</h2>
              <p className="text-sm text-[#B6CBE0] leading-relaxed">
                See teamwork, competition, hunting, and viruses in simple side-by-side diagrams.
              </p>
            </div>
            <span className="text-xs font-medium text-[#5CE6C6]">Open Relationship Lab →</span>
          </Link>

          <Link to="/scenario-studio" className="mv-surface-interactive rounded-xl p-7 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <p className="text-xs font-mono text-[#5CE6C6]">04</p>
              <h2 className="text-xl font-bold text-[#F1F7FB]">Enter Scenario Studio</h2>
              <p className="text-sm text-[#B6CBE0] leading-relaxed">
                Slide warmth, nutrients, oxygen, and pH — or pit World A against World B side by side.
              </p>
            </div>
            <span className="text-xs font-medium text-[#5CE6C6]">Run Simulation →</span>
          </Link>

          <Link to="/data-lab" className="mv-surface-interactive rounded-xl p-7 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <p className="text-xs font-mono text-[#F2C572]">05</p>
              <h2 className="text-xl font-bold text-[#F1F7FB]">Explore Microbial Data</h2>
              <p className="text-sm text-[#B6CBE0] leading-relaxed">
                Understand the 4 bacterial growth stages, compare synthetic curves, and export CSV files.
              </p>
            </div>
            <span className="text-xs font-medium text-[#5CE6C6]">Open Data Lab →</span>
          </Link>
        </div>
      </section>

      {/* 6. LATEST RESEARCH DISCOVERIES */}
      <section className="max-w-7xl mx-auto px-6 py-14 border-t border-[#B6D6F2]/16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#F1F7FB]">06. Latest Research Discoveries</h2>
            <p className="text-sm text-[#B6CBE0]">Real peer-reviewed studies explained simply.</p>
          </div>
          <Link to="/research" className="text-sm font-medium text-[#5CE6C6] hover:text-[#F1F7FB] whitespace-nowrap">
            All studies →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESEARCH_DISCOVERIES.slice(0, 3).map((entry) => {
            const s = SIMPLE_RESEARCH[entry.id];
            return (
              <Link
                key={entry.id}
                to="/research"
                className="mv-surface-interactive rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <p className="text-xs text-[#B6CBE0]">
                    {entry.journal} · {entry.year}
                  </p>
                  <h3 className="text-base font-bold text-[#F1F7FB] leading-snug">
                    {depth === 'simple' && s ? s.shortTitle : entry.title}
                  </h3>
                  <p className="text-sm text-[#B6CBE0] leading-relaxed">
                    {depth === 'simple' && s ? s.whyItMatters : entry.significance}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#5CE6C6]">Read summary →</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. ABOUT MICROVERSE */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-[#B6D6F2]/16">
        <div className="mv-surface rounded-xl p-8 lg:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="text-2xl font-bold text-[#F1F7FB]">07. About MicroVerse</h2>
            <p className="text-sm text-[#B6CBE0] leading-relaxed">
              MicroVerse keeps science honest by separating verified facts, 3D visual models, synthetic datasets, and educational simulations. No fabricated citations. No culturing instructions.
            </p>
          </div>
          <Link
            to="/about"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#B6D6F2]/22 bg-[#162C47]/85 text-sm font-medium text-[#F1F7FB] hover:border-[#5CE6C6]/50 transition-colors whitespace-nowrap shrink-0"
          >
            Our standards
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
