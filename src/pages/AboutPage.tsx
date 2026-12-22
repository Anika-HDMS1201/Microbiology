import React from 'react';
import { Link } from 'react-router-dom';

const PILLARS = [
  {
    title: 'Verified Facts',
    body: 'Every organism uses real NCBI Taxonomy IDs, and every research entry links to an actual peer-reviewed paper or PubMed record.',
  },
  {
    title: 'Conceptual 3D Models',
    body: 'Our 3D habitats and cells are built to help you picture shapes and parts clearly. They are educational illustrations, not exact microscopic scans.',
  },
  {
    title: 'Synthetic Datasets',
    body: 'Curves in the Micro Data Lab are clearly labeled synthetic examples that teach the four classic growth stages and allow safe CSV practice.',
  },
  {
    title: 'Model Simulations',
    body: 'Scenario Studio runs a documented freshwater math model (RK4 ODEs) to show cause-and-effect patterns, never real-world water forecasts.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12 lg:py-16 space-y-12">
      <div className="space-y-4 max-w-2xl">
        <p className="text-sm text-[#5CE6C6] font-medium">About MicroVerse</p>
        <h1 className="text-3xl lg:text-5xl font-bold text-[#F1F7FB] tracking-tight leading-tight">
          A universe you cannot see. A world you can explore.
        </h1>
        <p className="text-base text-[#B6CBE0] leading-relaxed">
          MicroVerse makes microbiology inviting without watering down the truth. Start in Simple mode for plain, everyday language — and flip to Deep Dive whenever you want formal names, equations, and primary sources.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {PILLARS.map((item) => (
          <div key={item.title} className="mv-surface rounded-xl p-6 space-y-2">
            <h2 className="text-lg font-bold text-[#F1F7FB]">{item.title}</h2>
            <p className="text-sm text-[#B6CBE0] leading-relaxed">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="mv-surface rounded-xl p-8 space-y-3">
        <h2 className="text-xl font-bold text-[#F1F7FB]">Safety & Scope</h2>
        <p className="text-sm text-[#B6CBE0] leading-relaxed">
          MicroVerse focuses strictly on educational, ecological, and computational microbiology. It does not provide protocols for culturing, growing, engineering, or handling potentially harmful microbes.
        </p>
        <div className="pt-3 flex flex-wrap gap-3">
          <Link
            to="/ecosystems"
            className="px-4 py-2 rounded-lg bg-[#5CE6C6] text-[#0F2034] text-xs font-semibold hover:bg-[#7CECD2] transition-colors"
          >
            Explore 3D Ecosystems
          </Link>
          <Link
            to="/scenario-studio"
            className="px-4 py-2 rounded-lg border border-[#B6D6F2]/22 text-xs font-medium text-[#F1F7FB] hover:bg-[#223F63] transition-colors"
          >
            Open Scenario Studio
          </Link>
        </div>
      </div>
    </div>
  );
};
