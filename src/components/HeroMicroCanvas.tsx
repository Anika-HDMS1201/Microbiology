import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  angle: number;
  vAngle: number;
  kind: 'bacteria' | 'alga' | 'protozoa' | 'fungus' | 'organic' | 'nutrient';
  color: string;
  alpha: number;
  phase: number;
}

export const HeroMicroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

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
      width = Math.max(rect.width, 300);
      height = Math.max(rect.height, 300);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = [];
    const addGroup = (
      count: number,
      kind: Particle['kind'],
      rMin: number,
      rMax: number,
      speed: number,
      color: string,
      alpha: number,
    ) => {
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * speed,
          vy: (Math.random() - 0.5) * speed,
          r: rMin + Math.random() * (rMax - rMin),
          angle: Math.random() * Math.PI * 2,
          vAngle: (Math.random() - 0.5) * 0.015,
          kind,
          color,
          alpha,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    addGroup(16, 'bacteria', 10, 16, 0.55, '#65DFBD', 0.85);
    addGroup(9, 'alga', 14, 21, 0.35, '#5BA8B5', 0.88);
    addGroup(4, 'protozoa', 22, 29, 0.65, '#A98AE8', 0.82);
    addGroup(4, 'fungus', 24, 34, 0.14, '#E9B872', 0.55);
    addGroup(20, 'organic', 2.5, 5.5, 0.25, '#91A9B1', 0.4);
    addGroup(34, 'nutrient', 1.2, 2.8, 0.4, '#65DFBD', 0.55);

    const drawFrame = (time: number) => {
      const t = time * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Subtle microscope field vignette
      const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.48, 30, width * 0.5, height * 0.5, Math.max(width, height) * 0.62);
      bgGrad.addColorStop(0, 'rgba(16, 38, 52, 0.92)');
      bgGrad.addColorStop(0.58, 'rgba(9, 22, 33, 0.96)');
      bgGrad.addColorStop(1, 'rgba(7, 18, 28, 1)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle concentric microscopy reticle rings
      ctx.save();
      ctx.strokeStyle = 'rgba(101, 223, 189, 0.07)';
      ctx.lineWidth = 1;
      [0.24, 0.38, 0.52].forEach((frac) => {
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.5, Math.min(width, height) * frac, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // Update positions & draw faint interaction links
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.angle += p.vAngle;

        if (pointerRef.current.active) {
          const dx = pointerRef.current.x - p.x;
          const dy = pointerRef.current.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 8) {
            const force = p.kind === 'nutrient' ? 0.015 : -0.008;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Gentle damping & speed cap
        const maxSpeed = p.kind === 'protozoa' ? 0.95 : p.kind === 'fungus' ? 0.22 : 0.65;
        const speed = Math.hypot(p.vx, p.vy);
        if (speed > maxSpeed) {
          p.vx = (p.vx / speed) * maxSpeed;
          p.vy = (p.vy / speed) * maxSpeed;
        }

        const margin = 42;
        if (p.x < -margin) p.x = width + margin;
        if (p.x > width + margin) p.x = -margin;
        if (p.y < -margin) p.y = height + margin;
        if (p.y > height + margin) p.y = -margin;
      }

      // Draw soft interaction lines between algae/bacteria and nearby nutrients
      ctx.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        if (a.kind !== 'bacteria' && a.kind !== 'alga' && a.kind !== 'protozoa') continue;
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          if (b.kind === 'organic') continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 82) {
            const op = (1 - dist / 82) * 0.16;
            ctx.strokeStyle = a.kind === 'protozoa' ? `rgba(169,138,232,${op})` : `rgba(101,223,189,${op})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw organisms
      for (const p of particles) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);

        if (p.kind === 'nutrient') {
          const pulse = 0.7 + 0.3 * Math.sin(t * 2.5 + p.phase);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha * pulse;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'organic') {
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(0, 0, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'bacteria') {
          // Flagellum wave
          const wave = Math.sin(t * 7 + p.phase) * 3.5;
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = 0.45;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(-p.r, 0);
          ctx.quadraticCurveTo(-p.r - 7, wave, -p.r - 13, -wave * 0.6);
          ctx.stroke();

          // Rod capsule
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = 'rgba(101, 223, 189, 0.15)';
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(-p.r, -p.r * 0.42, p.r * 2, p.r * 0.84, p.r * 0.42);
          ctx.fill();
          ctx.stroke();
          // Nucleoid hint
          ctx.fillStyle = 'rgba(101, 223, 189, 0.45)';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 0.42, p.r * 0.16, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'alga') {
          // Glowing microalga with cup chloroplast
          const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, p.r * 1.45);
          glow.addColorStop(0, 'rgba(91, 168, 181, 0.25)');
          glow.addColorStop(1, 'rgba(91, 168, 181, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 1.45, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = 'rgba(101, 223, 189, 0.16)';
          ctx.strokeStyle = '#65DFBD';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 0.68, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = 'rgba(101, 223, 189, 0.35)';
          ctx.beginPath();
          ctx.arc(0, p.r * 0.14, p.r * 0.42, 0.1, Math.PI - 0.1);
          ctx.fill();

          // Flagella
          const fWave = Math.sin(t * 5.2 + p.phase) * 4;
          ctx.strokeStyle = 'rgba(101, 223, 189, 0.5)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-2, -p.r * 0.68);
          ctx.quadraticCurveTo(-8, -p.r - 4 + fWave, -13, -p.r - 7);
          ctx.moveTo(2, -p.r * 0.68);
          ctx.quadraticCurveTo(8, -p.r - 4 - fWave, 13, -p.r - 7);
          ctx.stroke();
        } else if (p.kind === 'protozoa') {
          const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, p.r * 1.35);
          glow.addColorStop(0, 'rgba(169, 138, 232, 0.24)');
          glow.addColorStop(1, 'rgba(169, 138, 232, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 1.35, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = 'rgba(169, 138, 232, 0.13)';
          ctx.strokeStyle = '#A98AE8';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 0.9, p.r * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Cilia ticks
          ctx.strokeStyle = 'rgba(169, 138, 232, 0.45)';
          ctx.lineWidth = 0.9;
          for (let c = 0; c < 14; c++) {
            const ang = (c / 14) * Math.PI * 2;
            const wiggle = Math.sin(t * 9 + c + p.phase) * 0.08;
            const rx = Math.cos(ang) * p.r * 0.9;
            const ry = Math.sin(ang) * p.r * 0.48;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx + Math.cos(ang + wiggle) * 4.5, ry + Math.sin(ang + wiggle) * 4.5);
            ctx.stroke();
          }

          // Macronucleus & vacuole
          ctx.fillStyle = 'rgba(169, 138, 232, 0.38)';
          ctx.beginPath();
          ctx.ellipse(3, 0, p.r * 0.25, p.r * 0.15, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(233, 184, 114, 0.65)';
          ctx.beginPath();
          ctx.arc(-p.r * 0.38, 2, 3, 0, Math.PI * 2);
          ctx.stroke();
        } else if (p.kind === 'fungus') {
          ctx.globalAlpha = p.alpha;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-p.r * 0.85, p.r * 0.2);
          ctx.quadraticCurveTo(-p.r * 0.2, -p.r * 0.35, p.r * 0.6, 0);
          ctx.moveTo(0, -p.r * 0.1);
          ctx.quadraticCurveTo(p.r * 0.25, -p.r * 0.65, p.r * 0.68, -p.r * 0.55);
          ctx.moveTo(-p.r * 0.25, -p.r * 0.02);
          ctx.quadraticCurveTo(-p.r * 0.1, p.r * 0.48, p.r * 0.4, p.r * 0.52);
          ctx.stroke();
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.r * 0.6, 0, 2.5, 0, Math.PI * 2);
          ctx.arc(p.r * 0.68, -p.r * 0.55, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      animId = requestAnimationFrame(drawFrame);
    };

    animId = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[#65DFBD]/20 bg-[#07121C] shadow-[0_24px_80px_-24px_rgba(101,223,189,0.22)]">
      <canvas
        ref={canvasRef}
        className="block h-full w-full cursor-crosshair"
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
        }}
        onMouseLeave={() => {
          pointerRef.current.active = false;
        }}
      />

      {/* Microscope Viewport HUD overlays */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono tracking-wider text-[#91A9B1]">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#65DFBD]/25 bg-[#07121C]/75 px-3 py-1 text-[#65DFBD] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#65DFBD] mv-pulse-dot" />
          CONCEPTUAL FIELD VIEW
        </span>
        <span className="hidden rounded-full border border-white/10 bg-[#07121C]/70 px-3 py-1 backdrop-blur-md sm:inline-block">
          400× · DARK-FIELD ILLUMINATION
        </span>
      </div>

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
        <div className="rounded-xl border border-white/10 bg-[#07121C]/80 px-3.5 py-2 backdrop-blur-md">
          <div className="text-xs font-medium text-[#E7F2F2]">A digital world of microbial life.</div>
          <div className="mt-0.5 text-[11px] text-[#91A9B1]">Move cursor to perturb nutrient &amp; cell flow</div>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-[#07121C]/80 px-3 py-2 text-[10px] font-mono text-[#91A9B1] backdrop-blur-md">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#65DFBD]" /> Bacteria
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#5BA8B5]" /> Microalgae
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#A98AE8]" /> Protozoa
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[#E9B872]" /> Fungi
          </span>
        </div>
      </div>
    </div>
  );
};
