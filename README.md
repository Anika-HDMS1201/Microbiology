# MICROVERSE — Explore Life at the Microscopic Level

An interactive microbial ecosystem exploration and simulation platform built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Three.js**, and **Recharts**.

> **Scientific Transparency Notice:** MicroVerse explicitly separates peer-reviewed scientific facts (referenced via NCBI Taxonomy, PubMed, and DOIs) from conceptual SVG/3D illustrations, synthetic educational datasets, and simplified mathematical simulations. No pathogen culturing or propagation protocols are included.

## Features Implemented

- **Homepage** — Hero with animated dark-field microbial canvas (`HeroMicroCanvas`), plus all 7 core sections (Ecosystem Explorer, Microorganisms, Relationships, Scenario Studio, Microbial Data, Research Discoveries, About MicroVerse).
- **Ecosystem Explorer** (`/ecosystems`) — Switch between **Freshwater**, **Soil**, and **Fermentation** ecosystems with an interactive **Three.js 3D viewport** (orbit, zoom, raycasting click-to-inspect), gallery toggle, abiotic factors, nutrient cycling loops, and references.
- **Organism Database** (`/organisms`) — Searchable and category-filterable library covering **Bacteria**, **Fungi**, **Algae**, **Protozoa**, **Archaea**, and **Viruses**, with real NCBI Taxonomy IDs and detailed slide-over profiles.
- **Microbial Relationships** (`/relationships`) — Interactive dual-organism diagrams for **Mutualism**, **Commensalism**, **Competition**, **Predation**, **Parasitism**, and **Syntrophy & Cross-Feeding**.
- **Scenario Studio** (`/scenario-studio`) — Coupled Monod–Lotka–Volterra freshwater ODE model integrated with 4th-order Runge–Kutta (RK4):
  - Single-simulation controls for **Nutrient Availability**, **Temperature**, **Oxygen Availability**, and **pH**.
  - Animated ecosystem snapshot tied directly to simulated biomass + timeline playback scrubber.
  - Population dynamics, community composition, and resource/oxygen charts.
  - Full **Model Equations, Assumptions & Limitations** documentation tab.
  - **"Two Worlds. Two Outcomes."** parallel ecosystem comparison tab with independent World A & World B controls and comparative graphs.
- **Micro Data Lab** (`/data-lab`) — Interactive guide to the 4 classic bacterial growth phases (**Lag, Log, Stationary, Decline**), synthetic dataset comparison, summary statistics, filterable data table, and working **CSV export**.
- **Research Discoveries** (`/research`) — Curated peer-reviewed studies from *Science*, *Nature*, *Nature Microbiology*, and *eLife* with verified DOIs/PMIDs.
- **Ask MicroAI** (floating widget) — Transparent, citation-backed local educational Q&A preview (no external LLM API key required). To enable open-ended Q&A, connect a backend proxy endpoint grounded in verified literature.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Optional Stage 3 Extensions

- **Live Ask MicroAI:** Add a backend endpoint (e.g., FastAPI + RAG over NCBI/PubMed abstracts) and point `src/components/MicroAiWidget.tsx` to it.
- **Additional Ecosystem Solvers:** Add soil and fermentation ODE modules inside `src/sim/` following the structure of `freshwaterModel.ts`.
