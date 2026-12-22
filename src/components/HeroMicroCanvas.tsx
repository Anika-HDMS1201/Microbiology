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

    addGroup(16, 'bacteria', 10, 16, 0.55, '#5CE6C6', 0.9);
    addGroup(9, 'alga', 14, 21, 0.35, '#63C2D6', 0.92);
    addGroup(4, 'protozoa', 22, 29, 0.65, '#B698F5', 0.88);
    addGroup(4, 'fungus', 24, 34, 0.14, '#F2C572', 0.66);
    addGroup(20, 'organic', 2.5, 5.5, 0.25, '#B6CBE0', 0.44);
    addGroup(34, 'nutrient', 1.2, 2.8, 0.4, '#5CE6C6', 0.62);

    const drawFrame = (time: number) => {
      const t = time * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Luminous ocean-dusk microscope field
      const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.48, 30, width * 0.5, height * 0.5, Math.max(width, height) * 0.66);
      bgGrad.addColorStop(0, 'rgba(27, 71, 110, 0.94)');
      bgGrad.addColorStop(0.55, 'rgba(19, 47, 77, 0.97)');
      bgGrad.addColorStop(1, 'rgba(16, 35, 58, 1)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle concentric microscopy reticle rings
      ctx.save();
      ctx.strokeStyle = 'rgba(92, 230, 198, 0.11)';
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
            const op = (1 - dist / 82) * 0.24;
            ctx.strokeStyle = a.kind === 'protozoa' ? `rgba(182,152,245,${op})` : `rgba(92,230,198,${op})`;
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
          ctx.fillStyle = 'rgba(92, 230, 198, 0.2)';
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(-p.r, -p.r * 0.42, p.r * 2, p.r * 0.84, p.r * 0.42);
          ctx.fill();
          ctx.stroke();
          // Nucleoid hint
          ctx.fillStyle = 'rgba(92, 230, 198, 0.52)';
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 0.42, p.r * 0.16, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 'alga') {
          // Glowing microalga with cup chloroplast
          const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, p.r * 1.5);
          glow.addColorStop(0, 'rgba(99, 194, 214, 0.32)');
          glow.addColorStop(1, 'rgba(99, 194, 214, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 1.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = 'rgba(92, 230, 198, 0.22)';
          ctx.strokeStyle = '#5CE6C6';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 0.68, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = 'rgba(92, 230, 198, 0.42)';
          ctx.beginPath();
          ctx.arc(0, p.r * 0.14, p.r * 0.42, 0.1, Math.PI - 0.1);
          ctx.fill();

          // Flagella
          const fWave = Math.sin(t * 5.2 + p.phase) * 4;
          ctx.strokeStyle = 'rgba(92, 230, 198, 0.58)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-2, -p.r * 0.68);
          ctx.quadraticCurveTo(-8, -p.r - 4 + fWave, -13, -p.r - 7);
          ctx.moveTo(2, -p.r * 0.68);
          ctx.quadraticCurveTo(8, -p.r - 4 - fWave, 13, -p.r - 7);
          ctx.stroke();
        } else if (p.kind === 'protozoa') {
          const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, p.r * 1.4);
          glow.addColorStop(0, 'rgba(182, 152, 245, 0.32)');
          glow.addColorStop(1, 'rgba(182, 152, 245, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 1.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = 'rgba(182, 152, 245, 0.18)';
          ctx.strokeStyle = '#B698F5';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 0.9, p.r * 0.48, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Cilia ticks
          ctx.strokeStyle = 'rgba(182, 152, 245, 0.55)';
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
          ctx.fillStyle = 'rgba(182, 152, 245, 0.45)';
          ctx.beginPath();
          ctx.ellipse(3, 0, p.r * 0.25, p.r * 0.15, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(242, 197, 114, 0.78)';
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
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#B6D6F2]/22 bg-[#132F4D] shadow-[0_24px_60px_-24px_rgba(6,16,30,0.65)]">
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

      <div className="pointer-events-none absolute top-4 left-4 text-xs text-[#F1F7FB] bg-[#12253E]/82 border border-[#B6D6F2]/20 rounded-md px-2.5 py-1">
        A digital world of microbial life.
      </div>

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B6CBE0]">
        <span className="bg-[#12253E]/82 border border-[#B6D6F2]/20 rounded-md px-2.5 py-1">
          Move your cursor across the lens
        </span>
        <div className="flex flex-wrap items-center gap-3 bg-[#12253E]/82 border border-[#B6D6F2]/20 rounded-md px-2.5 py-1 text-[11px]">
          <span className="text-[#5CE6C6]">Bacteria</span>
          <span className="text-[#63C2D6]">Algae</span>
          <span className="text-[#B698F5]">Protozoa</span>
          <span className="text-[#F2C572]">Fungi</span>
        </div>
      </div>
    </div>
  );
};
