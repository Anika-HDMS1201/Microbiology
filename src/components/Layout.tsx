import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { OrganismDrawer } from './OrganismDrawer';
import { MicroAiWidget } from './MicroAiWidget';

const NAV_LINKS = [
  { to: '/ecosystems', label: 'Ecosystems' },
  { to: '/scenario-studio', label: 'Scenario Studio' },
  { to: '/data-lab', label: 'Data Lab' },
  { to: '/research', label: 'Research' },
  { to: '/about', label: 'About' },
];

export const Layout: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#122338] text-[#F1F7FB]">
      {/* Soft ambient color glow behind frosted panels */}
      <div className="pointer-events-none fixed inset-0 z-0 mv-aurora-bg" aria-hidden="true" />

      {/* Strict 3-zone frosted top bar contract */}
      <header className="sticky top-0 z-40 h-16 bg-[#142740]/80 backdrop-blur-md border-b border-[#B6D6F2]/18">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line wordmark only */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-lg font-bold tracking-tight text-[#F1F7FB] whitespace-nowrap shrink-0 hover:text-[#5CE6C6] transition-colors"
          >
            MICROVERSE
          </Link>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                    isActive
                      ? 'text-[#F1F7FB] border-[#5CE6C6]'
                      : 'text-[#B6CBE0] border-transparent hover:text-[#F1F7FB]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/ecosystems"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#5CE6C6] text-[#0F2034] text-xs font-semibold hover:bg-[#7CECD2] transition-colors whitespace-nowrap shrink-0 shadow-[0_0_20px_-6px_rgba(92,230,198,0.55)]"
            >
              Explore 3D
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden p-2 rounded-lg text-[#F1F7FB] hover:bg-[#223F63] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <nav
            className="md:hidden bg-[#162C47]/96 backdrop-blur-md border-b border-[#B6D6F2]/18 px-6 py-4 flex flex-col gap-3"
            aria-label="Mobile navigation"
          >
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[#F1F7FB] py-1"
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-[#B6CBE0] hover:text-[#F1F7FB] py-1"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-[#B6D6F2]/16 flex items-center gap-4">
              <Link
                to="/organisms"
                onClick={() => setMobileOpen(false)}
                className="text-sm text-[#5CE6C6]"
              >
                Microbe Library
              </Link>
              <Link
                to="/relationships"
                onClick={() => setMobileOpen(false)}
                className="text-sm text-[#5CE6C6]"
              >
                Relationships
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="relative z-10 flex-1">
        <Outlet />
      </main>

      {/* Quiet frosted footer */}
      <footer className="relative z-10 border-t border-[#B6D6F2]/16 bg-[#0F2034]/72 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-sm font-bold tracking-tight text-[#F1F7FB]">
              MICROVERSE
            </p>
            <p className="text-xs text-[#B6CBE0]">
              Explore Life at the Microscopic Level. Educational microbiology platform — no culturing protocols included.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#B6CBE0]">
            <Link to="/organisms" className="hover:text-[#F1F7FB] transition-colors">Microbes</Link>
            <Link to="/relationships" className="hover:text-[#F1F7FB] transition-colors">Relationships</Link>
            <Link to="/scenario-studio" className="hover:text-[#F1F7FB] transition-colors">Scenario Studio</Link>
            <Link to="/data-lab" className="hover:text-[#F1F7FB] transition-colors">Data Lab</Link>
            <Link to="/about" className="hover:text-[#F1F7FB] transition-colors">About</Link>
          </div>
        </div>
      </footer>

      <OrganismDrawer />
      <MicroAiWidget />
    </div>
  );
};
