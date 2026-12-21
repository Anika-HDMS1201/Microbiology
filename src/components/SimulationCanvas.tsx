import React, { useEffect, useRef } from 'react';
import type { SimState } from '../sim/freshwaterModel';

interface SimulationCanvasProps {
  state: SimState;
  label?: string;
  compact?: boolean;
}

interface Entity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: 'algae' | 'cyano' | 'bacteria' | 'protozoa';
  phase: number;
}

/**
 * Live visual representation of a simulated freshwater microbial community.
 * Entity counts scale directly with the current ODE state vector.
 */
export const SimulationCanvas: React.FC<SimulationCanvasProps> = ({
  state,
  label,
  compact = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef<SimState>(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 200);
      height = Math.max(rect.height, 140);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const makePool = (count: number, kind: Entity['kind'], speed: number): Entity[] =>
      Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speed,
        vy: (Math.random() - 0.5) * speed,
        kind,
        phase: Math.random() * Math.PI * 2,
      }));

    // Pre-allocated max pools; rendered slice depends on ODE biomass
    const pools = {
      algae: makePool(42, 'algae', 0.45),
      cyano: makePool(48, 'cyano', 0.25),
      bacteria: makePool(64, 'bacteria', 0.72),
      protozoa: makePool(18, 'protozoa', 0.88),
    };

    const draw = (time: number) => {
      const t = time * 0.001;
      const s = stateRef.current;

      // Water tint shifts with cyanobacteria bloom and dissolved oxygen
      const bloomRatio = Math.min(1, s.cyanobacteria / 5.5);
      const hypoxiaRatio = Math.min(1, Math.max(0, (4.5 - s.oxygen) / 4.5));

      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(
        0,
        `rgba(${Math.round(12 + bloomRatio * 14 + hypoxiaRatio * 18)}, ${Math.round(
          34 + bloomRatio * 16 - hypoxiaRatio * 14,
        )}, ${Math.round(48 - bloomRatio * 10 - hypoxiaRatio * 16)}, 1)`,
      );
      grad.addColorStop(1, '#07121C');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Nutrient shimmer particles
      const nutDots = Math.min(50, Math.round(s.nutrients * 12));
      ctx.fillStyle = 'rgba(101, 223, 189, 0.28)';
      for (let i = 0; i < nutDots; i++) {
        const px = ((i * 73.1 + t * 8) % width);
        const py = ((i * 41.7 + Math.sin(t + i) * 12) % height);
        ctx.beginPath();
        ctx.arc(px, Math.abs(py), 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      const activeCounts = {
        algae: Math.max(1, Math.min(pools.algae.length, Math.round(s.algae * 5.2))),
        cyano: Math.max(0, Math.min(pools.cyano.length, Math.round(s.cyanobacteria * 6.0))),
        bacteria: Math.max(2, Math.min(pools.bacteria.length, Math.round(s.bacteria * 7.5))),
        protozoa: Math.max(0, Math.min(pools.protozoa.length, Math.round(s.protozoa * 4.5))),
      };

      const renderList = (arr: Entity[], count: number) => {
        for (let i = 0; i < count; i++) {
          const e = arr[i];
          e.x += e.vx;
          e.y += e.vy;
          // Buoyant cyanobacteria drift slightly upward
          if (e.kind === 'cyano') {
            e.y -= 0.08;
            if (e.y < 14) e.y = height - 10;
          }
          if (e.x < -10) e.x = width + 10;
          if (e.x > width + 10) e.x = -10;
          if (e.y < -10) e.y = height + 10;
          if (e.y > height + 10) e.y = -10;

          if (e.kind === 'algae') {
            ctx.fillStyle = 'rgba(101, 223, 189, 0.85)';
            ctx.beginPath();
            ctx.arc(e.x, e.y, 4.2, 0, Math.PI * 2);
            ctx.fill();
          } else if (e.kind === 'cyano') {
            ctx.fillStyle = 'rgba(91, 168, 181, 0.78)';
            ctx.strokeStyle = 'rgba(101, 223, 189, 0.45)';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.arc(e.x, e.y, 4.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          } else if (e.kind === 'bacteria') {
            ctx.fillStyle = 'rgba(233, 184, 114, 0.8)';
            ctx.beginPath();
            ctx.ellipse(e.x, e.y, 3.6, 1.8, Math.atan2(e.vy, e.vx), 0, Math.PI * 2);
            ctx.fill();
          } else if (e.kind === 'protozoa') {
            ctx.fillStyle = 'rgba(169, 138, 232, 0.35)';
            ctx.strokeStyle = 'rgba(169, 138, 232, 0.95)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.ellipse(e.x, e.y, 8.2, 4.4, Math.atan2(e.vy, e.vx), 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
        }
      };

      renderList(pools.bacteria, activeCounts.bacteria);
      renderList(pools.algae, activeCounts.algae);
      renderList(pools.cyano, activeCounts.cyano);
      renderList(pools.protozoa, activeCounts.protozoa);

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#07121C] ${
        compact ? 'h-[190px]' : 'h-[240px]'
      }`}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />

      <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono">
        <span className="rounded-full border border-white/15 bg-[#07121C]/80 px-2.5 py-0.5 text-[#E7F2F2] backdrop-blur-md">
          {label ? `${label} · ` : ''}DAY {state.day}
        </span>
        <span className="rounded-full border border-[#65DFBD]/25 bg-[#07121C]/80 px-2.5 py-0.5 text-[#65DFBD] backdrop-blur-md">
          O₂ {state.oxygen.toFixed(1)} mg/L
        </span>
      </div>

      <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#91A9B1]">
        <div className="flex flex-wrap gap-2.5 rounded-lg border border-white/10 bg-[#07121C]/75 px-2.5 py-1 backdrop-blur-md">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#65DFBD]" /> Algae ({state.algae.toFixed(1)})
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#5BA8B5]" /> Cyano ({state.cyanobacteria.toFixed(1)})
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#E9B872]" /> Bacteria ({state.bacteria.toFixed(1)})
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#A98AE8]" /> Protozoa ({state.protozoa.toFixed(1)})
          </span>
        </div>
      </div>
    </div>
  );
};
