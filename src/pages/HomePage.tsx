import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  FlaskConical,
  BarChart3,
  BookOpen,
  GitBranch,
  Database,
  ShieldCheck,
  ExternalLink,
  Layers,
  Sparkles,
} from 'lucide-react';
import { HeroMicroCanvas } from '../components/HeroMicroCanvas';
import { OrganismDiagram } from '../components/OrganismDiagram';
import { ECOSYSTEMS } from '../data/ecosystems';
import { ORGANISMS } from '../data/organisms';
import { RELATIONSHIPS } from '../data/relationships';
import { RESEARCH_DISCOVERIES } from '../data/research';

const FEATURED_ORGANISM_IDS = [
  'chlamydomonas-reinhardtii',
  'paramecium-caudatum',
  'streptomyces-coelicolor',
  'saccharomyces-cerevisiae',
  'methanobrevibacter-smithii',
  'escherichia-phage-t4',
];

export const HomePage: React.FC = () => {
  const featuredOrganisms = ORGANISMS.filter((o) => FEATURED_ORGANISM_IDS.includes(o.id));
  const latestResearch = RESEARCH_DISCOVERIES.slice(0, 3);

  return (
    <div className="relative overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative mv-grid-bg mv-radial-glow border-b border-white/6">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#65DFBD]/30 bg-[#65DFBD]/10 px-3.5 py-1 text-xs font-medium text-[#65DFBD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#65DFBD] mv-pulse-dot" />
              MICROVERSE · Explore Life at the Microscopic Level.
            </div>

            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-[#E7F2F2] sm:text-5xl lg:text-[3.5rem]">
              Explore Life Beyond the{' '}
              <span className="bg-gradient-to-r from-[#65DFBD] via-[#5BA8B5] to-[#A98AE8] bg-clip-text text-transparent">
                Visible World.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#91A9B1] sm:text-lg">
              Enter a living digital ecosystem. Discover microorganisms, explore biological relationships and investigate how microscopic environments change.
            </p>

            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/ecosystems"
                className="inline-flex items-center gap-2 rounded-full bg-[#65DFBD] px-6 py-3 text-sm font-semibold text-[#07121C] transition hover:bg-[#7ee8ca] mv-glow-teal"
              >
                <Compass className="h-4 w-4" />
                Enter the Ecosystem
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/scenario-studio"
                className="inline-flex items-center gap-2 rounded-full border border-[#A98AE8]/45 bg-[#101F2A]/80 px-6 py-3 text-sm font-semibold text-[#E7F2F2] transition hover:border-[#A98AE8] hover:bg-[#A98AE8]/14"
              >
                <FlaskConical className="h-4 w-4 text-[#A98AE8]" />
                Explore Scenario Studio
              </Link>
            </div>

            {/* Key platform metrics */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="font-mono text-2xl font-bold text-[#E7F2F2]">3</div>
                <div className="mt-0.5 text-xs text-[#91A9B1]">3D Microbial Ecosystems</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-[#65DFBD]">{ORGANISMS.length}</div>
                <div className="mt-0.5 text-xs text-[#91A9B1]">NCBI-Referenced Taxa</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-bold text-[#A98AE8]">6</div>
                <div className="mt-0.5 text-xs text-[#91A9B1]">Interactive Relationships</div>
              </div>
            </div>
          </motion.div>

          {/* Right Animated Microbial World */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="h-[380px] sm:h-[440px] lg:col-span-6 lg:h-[500px]"
          >
            <HeroMicroCanvas />
          </motion.div>
        </div>
      </section>

      {/* SECTION 1: Enter a Microbial World */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#65DFBD]">
              01 · Ecosystem Explorer
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
              Enter a Microbial World
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#91A9B1] sm:text-base">
              Choose a living environment, orbit interactive 3D cellular assemblies, and click individual organisms to examine their biology and ecological niche.
            </p>
          </div>
          <Link
            to="/ecosystems"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#65DFBD] hover:underline"
          >
            Launch 3D Explorer <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ECOSYSTEMS.map((eco) => (
            <Link
              key={eco.id}
              to={`/ecosystems?env=${eco.id}`}
              className="group mv-card mv-card-hover flex flex-col rounded-2xl p-6"
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: `${eco.accentColor}44`,
                    backgroundColor: `${eco.accentColor}16`,
                    color: eco.accentColor,
                  }}
                >
                  <Layers className="h-5 w-5" />
                </span>
                <span className="font-mono text-[11px] text-[#91A9B1]">
                  {eco.organismIds.length} Organisms
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold text-[#E7F2F2] group-hover:text-[#65DFBD] transition">
                {eco.name}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#5BA8B5]">{eco.subtitle}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#91A9B1]">{eco.tagline}</p>

              <div className="mt-6 flex items-center justify-between border-t border-white/8 pt-4 text-xs">
                <span className="text-[#91A9B1]">Temp: {eco.ambientConditions.tempRange}</span>
                <span className="inline-flex items-center gap-1 font-medium" style={{ color: eco.accentColor }}>
                  Explore <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 2: Discover Microorganisms */}
      <section className="border-y border-white/6 bg-[#091622]/70">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A98AE8]">
                02 · Microorganism Database
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
                Discover Microorganisms
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#91A9B1] sm:text-base">
                Search across Bacteria, Fungi, Algae, Protozoa, Archaea, and Viruses—each profile grounded in NCBI Taxonomy and peer-reviewed ecology.
              </p>
            </div>
            <Link
              to="/organisms"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#101F2A] px-4 py-2 text-xs font-medium text-[#E7F2F2] hover:border-[#A98AE8]/50 hover:text-[#A98AE8]"
            >
              <Database className="h-3.5 w-3.5" />
              Browse Full Library ({ORGANISMS.length})
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredOrganisms.map((org) => (
              <Link
                key={org.id}
                to={`/organisms?selected=${org.id}`}
                className="group mv-card mv-card-hover flex items-start gap-4 rounded-2xl p-5"
              >
                <div className="shrink-0 rounded-xl border border-white/8 bg-[#07121C] p-1.5">
                  <OrganismDiagram type={org.morphologyType} color={org.accentColor} size={68} />
                </div>
                <div className="min-w-0 flex-1">
                  <span
                    className="inline-block rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      backgroundColor: `${org.accentColor}1A`,
                      color: org.accentColor,
                    }}
                  >
                    {org.category}
                  </span>
                  <h3 className="mt-1.5 truncate text-sm font-semibold italic text-[#E7F2F2] group-hover:text-[#65DFBD]">
                    {org.scientificName}
                  </h3>
                  <p className="text-[11px] text-[#5BA8B5]">{org.commonName}</p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#91A9B1]">
                    {org.ecologicalRole}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Explore Microbial Relationships */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#5BA8B5]">
              03 · Ecological Interactions
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
              Explore Microbial Relationships
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#91A9B1] sm:text-base">
              Microorganisms never act in isolation. Inspect interactive diagrams showing mutualism, commensalism, competition, predation, parasitism, and syntrophy.
            </p>
          </div>
          <Link
            to="/relationships"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5BA8B5] hover:underline"
          >
            Open Relationship Diagrams <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {RELATIONSHIPS.map((rel) => (
            <Link
              key={rel.id}
              to={`/relationships?type=${rel.id}`}
              className="group mv-card mv-card-hover rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-base font-semibold text-[#E7F2F2] group-hover:text-[#65DFBD]">
                  <GitBranch className="h-4 w-4" style={{ color: rel.accentColor }} />
                  {rel.name}
                </span>
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono text-[11px]"
                  style={{ backgroundColor: `${rel.accentColor}1A`, color: rel.accentColor }}
                >
                  {rel.notation}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#91A9B1]">{rel.tagline}</p>
              <div className="mt-4 rounded-xl border border-white/6 bg-[#07121C]/70 px-3 py-2 text-[11px] text-[#E7F2F2]/90">
                <span className="text-[#91A9B1]">Example: </span>
                <span className="italic">{rel.realExample}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 4: Enter Scenario Studio */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#65DFBD]/25 bg-gradient-to-br from-[#102636] via-[#0C1D2A] to-[#17182B] p-8 sm:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#65DFBD]/35 bg-[#65DFBD]/12 px-3 py-1 font-mono text-[11px] text-[#65DFBD]">
                <Sparkles className="h-3.5 w-3.5" /> 04 · Signature Feature
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
                Scenario Studio &amp; <span className="text-[#A98AE8]">Two Worlds. Two Outcomes.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#91A9B1] sm:text-base">
                Adjust nutrient loading, temperature, dissolved oxygen, and pH inside a documented coupled ODE freshwater model (RK4 integrator). Run single simulations or compare two divergent worlds side by side with full mathematical transparency.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/scenario-studio"
                  className="inline-flex items-center gap-2 rounded-full bg-[#65DFBD] px-5 py-2.5 text-sm font-semibold text-[#07121C] transition hover:bg-[#7ee8ca]"
                >
                  <FlaskConical className="h-4 w-4" />
                  Run a Simulation
                </Link>
                <Link
                  to="/scenario-studio?tab=compare"
                  className="inline-flex items-center gap-2 rounded-full border border-[#A98AE8]/45 bg-[#A98AE8]/12 px-5 py-2.5 text-sm font-semibold text-[#E7F2F2] transition hover:bg-[#A98AE8]/22"
                >
                  Compare Two Worlds
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {[
                { label: 'Nutrient Supply', val: 'Monod Kinetics', tone: '#65DFBD' },
                { label: 'Temperature', val: '6–36 °C Curve', tone: '#E9B872' },
                { label: 'Dissolved O₂', val: 'Solubility + Resp.', tone: '#5BA8B5' },
                { label: 'pH Tolerance', val: '4.5–9.5 Response', tone: '#A98AE8' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-[#07121C]/75 p-4 backdrop-blur-md"
                >
                  <div className="h-2 w-2 rounded-full" style={{ backgroundColor: item.tone }} />
                  <div className="mt-3 text-xs text-[#91A9B1]">{item.label}</div>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-[#E7F2F2]">{item.val}</div>
                </div>
              ))}
              <div className="col-span-2 rounded-xl border border-white/10 bg-[#07121C]/80 px-4 py-2.5 text-[11px] text-[#91A9B1]">
                Educational Simulation · Equations, assumptions &amp; limitations displayed openly.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Explore Microbial Data */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#65DFBD]">
              05 · Micro Data Lab
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
              Explore Microbial Data
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#91A9B1] sm:text-base">
              Inspect the four classic bacterial growth phases—Lag, Log, Stationary, and Decline—compare clearly labelled synthetic datasets, review summary statistics, filter data tables, and export clean CSV files.
            </p>
            <Link
              to="/data-lab"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#65DFBD]/35 bg-[#65DFBD]/12 px-5 py-2.5 text-sm font-medium text-[#65DFBD] transition hover:bg-[#65DFBD]/20"
            >
              <BarChart3 className="h-4 w-4" />
              Open Micro Data Lab
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:col-span-7">
            {[
              { n: '01', name: 'Lag', desc: 'Enzymatic adaptation', color: '#5BA8B5', h: 'h-16' },
              { n: '02', name: 'Log', desc: 'Exponential doubling', color: '#65DFBD', h: 'h-32' },
              { n: '03', name: 'Stationary', desc: 'Growth = death rate', color: '#E9B872', h: 'h-36' },
              { n: '04', name: 'Decline', desc: 'Viability decreases', color: '#E8828A', h: 'h-24' },
            ].map((phase) => (
              <Link
                key={phase.name}
                to="/data-lab"
                className="mv-card mv-card-hover flex flex-col justify-between rounded-2xl p-4"
              >
                <div className="font-mono text-[10px] text-[#91A9B1]">PHASE {phase.n}</div>
                <div className="my-4 flex h-36 items-end justify-center">
                  <div
                    className={`w-10 rounded-t-xl ${phase.h} opacity-80`}
                    style={{
                      background: `linear-gradient(to top, ${phase.color}22, ${phase.color})`,
                    }}
                  />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#E7F2F2]">{phase.name}</div>
                  <div className="text-[11px] text-[#91A9B1]">{phase.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Latest Research Discoveries */}
      <section className="border-y border-white/6 bg-[#091622]/65">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#E9B872]">
                06 · Peer-Reviewed Literature
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
                Latest Research Discoveries
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#91A9B1] sm:text-base">
                Real, verified discoveries from <em>Science</em>, <em>Nature</em>, <em>Nature Microbiology</em>, and <em>eLife</em>—with direct PubMed and DOI links.
              </p>
            </div>
            <Link
              to="/research"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E9B872] hover:underline"
            >
              View All Research <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {latestResearch.map((paper) => (
              <div key={paper.id} className="mv-card flex flex-col rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="rounded-full bg-[#E9B872]/15 px-2.5 py-0.5 font-medium text-[#E9B872]">
                    {paper.category}
                  </span>
                  <span className="font-mono text-[#91A9B1]">
                    {paper.journal} · {paper.year}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-semibold leading-snug text-[#E7F2F2]">
                  {paper.title}
                </h3>
                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#91A9B1]">
                  {paper.summary}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-4 text-xs">
                  <span className="font-mono text-[10px] text-[#91A9B1]">DOI: {paper.doi}</span>
                  <a
                    href={paper.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#65DFBD] hover:underline"
                  >
                    Source <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: About MicroVerse */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mv-card rounded-3xl p-8 sm:p-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#65DFBD]">
                07 · About MicroVerse
              </span>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#E7F2F2]">
                A Universe You Cannot See. A World You Can Explore.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#91A9B1] sm:text-base">
                MicroVerse combines microbial ecology, 3D scientific visualization, transparent mathematical simulations, and verified research references into one cohesive platform. Built for students, educators, and microbiology enthusiasts, it explicitly distinguishes established scientific facts from conceptual illustrations and illustrative synthetic datasets.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-[#E7F2F2] transition hover:border-[#65DFBD]/40 hover:text-[#65DFBD]"
                >
                  <BookOpen className="h-4 w-4" />
                  Scientific Integrity &amp; Roadmap
                </Link>
              </div>
            </div>
            <div className="space-y-3 lg:col-span-4">
              {[
                { title: 'Verified Taxonomy', desc: 'Linked directly to NCBI Taxonomy browser entries.' },
                { title: 'Open Equations', desc: 'Scenario Studio reveals every assumption and limitation.' },
                { title: 'Educational Biosafety', desc: 'Strictly theoretical—zero pathogen culturing protocols.' },
              ].map((pill) => (
                <div
                  key={pill.title}
                  className="flex items-start gap-3 rounded-2xl border border-white/8 bg-[#07121C]/75 p-4"
                >
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#65DFBD]" />
                  <div>
                    <div className="text-sm font-semibold text-[#E7F2F2]">{pill.title}</div>
                    <div className="text-xs text-[#91A9B1]">{pill.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
