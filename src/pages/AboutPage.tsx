import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowRight,
  Microscope,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#65DFBD]/35 bg-[#65DFBD]/12 text-[#65DFBD]">
          <Microscope className="h-6 w-6" />
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#65DFBD]">
            Platform Vision &amp; Integrity
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-[#E7F2F2] sm:text-4xl">
            About MicroVerse
          </h1>
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#91A9B1]">
        MicroVerse is an interactive microbial ecosystem exploration platform built to replace static notes with living visual models, transparent mathematical simulations, and peer-reviewed scientific grounding.
      </p>

      {/* Epistemic Separation */}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="mv-card rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#65DFBD]">
            <ShieldCheck className="h-5 w-5" /> Scientific Accuracy Standards
          </div>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#91A9B1]">
            <li>
              <strong className="text-[#E7F2F2]">Verified Taxonomy:</strong> Every microorganism profile references a real NCBI Taxonomy identifier and official PubMed queries.
            </li>
            <li>
              <strong className="text-[#E7F2F2]">Real Literature:</strong> Research Discoveries include real peer-reviewed publications with verified DOIs and PMIDs.
            </li>
            <li>
              <strong className="text-[#E7F2F2]">Honest Labeling:</strong> Synthetic datasets, conceptual SVG/3D illustrations, and educational ODE simulations are explicitly separated from experimentally verified facts.
            </li>
          </ul>
        </div>

        <div className="mv-card rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#A98AE8]">
            <Layers className="h-5 w-5" /> Educational Biosafety Scope
          </div>
          <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#91A9B1]">
            <li>
              <strong className="text-[#E7F2F2]">Theoretical &amp; Computational Focus:</strong> MicroVerse teaches microbial ecology, metabolic interactions, and population modeling conceptually.
            </li>
            <li>
              <strong className="text-[#E7F2F2]">No Harm Protocols:</strong> The platform strictly excludes actionable wet-lab instructions for culturing, isolating, engineering, or propagating hazardous microorganisms.
            </li>
            <li>
              <strong className="text-[#E7F2F2]">Safe Model Organisms:</strong> Featured taxa focus on well-established educational, environmental, and food-science models.
            </li>
          </ul>
        </div>
      </div>

      {/* Development Roadmap */}
      <section className="mt-10 mv-card rounded-2xl p-6 sm:p-8">
        <h2 className="text-xl font-bold text-[#E7F2F2]">Staged Architecture &amp; Roadmap</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            {
              stage: 'Stage 1 · Implemented',
              status: 'done',
              title: 'Functional MVP',
              items: [
                'Homepage & animated dark-field canvas',
                'Ecosystem Explorer (3 environments)',
                'Searchable Organism Database',
                '6 Microbial Relationship diagrams',
                'Scenario Studio (RK4 freshwater ODE)',
                'Micro Data Lab with CSV export',
              ],
            },
            {
              stage: 'Stage 2 · Implemented',
              status: 'done',
              title: 'Advanced Experience',
              items: [
                'Interactive Three.js 3D ecosystems',
                'Raycasting click-to-inspect organisms',
                'Two Worlds. Two Outcomes. comparison',
                'Documented equations & assumptions',
                'Verified Research Discoveries feed',
              ],
            },
            {
              stage: 'Stage 3 · Future Extension',
              status: 'next',
              title: 'Intelligent Features',
              items: [
                'Connect live LLM backend to Ask MicroAI',
                'Python FastAPI + SciPy ODE engine',
                'Soil & fermentation simulation models',
                'Live PubMed / NCBI API ingestion',
              ],
            },
          ].map((col) => (
            <div
              key={col.stage}
              className="rounded-2xl border border-white/10 bg-[#07121C]/70 p-4"
            >
              <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#65DFBD]">
                {col.status === 'done' ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#65DFBD]" />
                ) : (
                  <Clock className="h-3.5 w-3.5 text-[#A98AE8]" />
                )}
                {col.stage}
              </div>
              <h3 className="mt-2 text-base font-semibold text-[#E7F2F2]">{col.title}</h3>
              <ul className="mt-3 space-y-1.5 text-xs text-[#91A9B1]">
                {col.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture & API Note */}
      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="mv-card rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#5BA8B5]">
            <Cpu className="h-5 w-5" /> Technology Stack
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#91A9B1]">
            Built with React 19, TypeScript, Vite, Tailwind CSS v4, Three.js (WebGL 3D ecosystem rendering with raycasting), Recharts (scientific plots), Framer Motion, and Lucide icons. The modular <code className="text-[#65DFBD]">src/data/</code> and <code className="text-[#65DFBD]">src/sim/</code> layers make adding new ecosystems, taxa, or ODE solvers straightforward.
          </p>
        </div>

        <div className="mv-card rounded-2xl p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#E9B872]">
            <Sparkles className="h-5 w-5" /> Activating Full Ask MicroAI
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#91A9B1]">
            No external API key is shipped in this frontend build. Ask MicroAI currently runs a transparent, curated citation-backed knowledge engine. To enable open-ended RAG Q&amp;A later, add a backend proxy endpoint (e.g. FastAPI) with retrieval grounded strictly in NCBI/PubMed abstracts.
          </p>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          to="/ecosystems"
          className="inline-flex items-center gap-2 rounded-full bg-[#65DFBD] px-5 py-2.5 text-sm font-semibold text-[#07121C] hover:bg-[#7ee8ca]"
        >
          Explore Ecosystems <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          to="/scenario-studio"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101F2A] px-5 py-2.5 text-sm font-medium text-[#E7F2F2] hover:border-[#A98AE8]/50"
        >
          Open Scenario Studio
        </Link>
      </div>
    </div>
  );
};
