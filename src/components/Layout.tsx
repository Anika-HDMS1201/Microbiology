import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, Microscope, ShieldCheck } from 'lucide-react';
import { MicroAiWidget } from './MicroAiWidget';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/ecosystems', label: 'Ecosystem Explorer' },
  { to: '/scenario-studio', label: 'Scenario Studio' },
  { to: '/data-lab', label: 'Micro Data Lab' },
  { to: '/research', label: 'Research Discoveries' },
  { to: '/about', label: 'About' },
];

export const Layout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#07121C] text-[#E7F2F2]">
      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#07121C]/82 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="group flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#65DFBD]/35 bg-[#65DFBD]/12 text-[#65DFBD] transition group-hover:bg-[#65DFBD]/20">
              <Microscope className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-[0.18em] text-[#E7F2F2]">MICROVERSE</div>
              <div className="hidden text-[10px] tracking-wide text-[#91A9B1] sm:block">
                Microbial Ecology Platform
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-1.5 text-[13px] font-medium transition ${
                    isActive
                      ? 'border border-[#65DFBD]/30 bg-[#65DFBD]/12 text-[#65DFBD]'
                      : 'text-[#91A9B1] hover:bg-white/5 hover:text-[#E7F2F2]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Secondary utility shortcut + Mobile trigger */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/organisms"
              className="hidden rounded-full border border-white/12 bg-[#101F2A] px-3.5 py-1.5 text-xs font-medium text-[#E7F2F2] transition hover:border-[#A98AE8]/50 hover:text-[#A98AE8] sm:inline-flex"
            >
              Organism Library
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-xl border border-white/12 bg-[#101F2A] p-2 text-[#E7F2F2] lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0A1722] px-4 py-3 lg:hidden">
            <nav className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[#65DFBD]/14 text-[#65DFBD]'
                        : 'text-[#91A9B1] hover:bg-white/5 hover:text-[#E7F2F2]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/organisms"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#A98AE8] hover:bg-white/5"
              >
                Organism Database
              </NavLink>
              <NavLink
                to="/relationships"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#5BA8B5] hover:bg-white/5"
              >
                Microbial Relationships
              </NavLink>
            </nav>
          </div>
        )}
      </header>

      {/* Main Route View */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-white/8 bg-[#050E16]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#65DFBD]/35 bg-[#65DFBD]/12 text-[#65DFBD]">
                  <Microscope className="h-4 w-4" />
                </div>
                <span className="text-sm font-bold tracking-[0.2em]">MICROVERSE</span>
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#91A9B1]">
                Explore Life at the Microscopic Level. An educational, theoretical, and computational microbiology platform built for transparent scientific discovery.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#65DFBD]/20 bg-[#65DFBD]/8 px-3 py-1 text-[11px] text-[#65DFBD]">
                <ShieldCheck className="h-3.5 w-3.5" />
                Simulations &amp; synthetic datasets are explicitly labelled.
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E7F2F2]">Platform</h4>
              <ul className="mt-3 space-y-2 text-xs text-[#91A9B1]">
                <li><Link to="/ecosystems" className="hover:text-[#65DFBD]">Ecosystem Explorer</Link></li>
                <li><Link to="/organisms" className="hover:text-[#65DFBD]">Organism Database</Link></li>
                <li><Link to="/relationships" className="hover:text-[#65DFBD]">Microbial Relationships</Link></li>
                <li><Link to="/scenario-studio" className="hover:text-[#65DFBD]">Scenario Studio</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E7F2F2]">Research &amp; Data</h4>
              <ul className="mt-3 space-y-2 text-xs text-[#91A9B1]">
                <li><Link to="/data-lab" className="hover:text-[#65DFBD]">Micro Data Lab</Link></li>
                <li><Link to="/research" className="hover:text-[#65DFBD]">Research Discoveries</Link></li>
                <li><Link to="/about" className="hover:text-[#65DFBD]">About &amp; Methodology</Link></li>
                <li>
                  <a
                    href="https://www.ncbi.nlm.nih.gov/taxonomy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#65DFBD]"
                  >
                    NCBI Taxonomy Reference
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/8 pt-6 text-xs text-[#91A9B1]/80 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} MicroVerse — A Universe You Cannot See. A World You Can Explore.</span>
            <span>Educational &amp; computational use only · No culturing protocols</span>
          </div>
        </div>
      </footer>

      <MicroAiWidget />
    </div>
  );
};
