import React from 'react';
import type { MorphologyType } from '../data/organisms';

interface OrganismDiagramProps {
  type: MorphologyType;
  color?: string;
  size?: number;
  className?: string;
}

export const OrganismDiagram: React.FC<OrganismDiagramProps> = ({
  type,
  color = '#5CE6C6',
  size = 112,
  className = '',
}) => {
  const glowId = `glow-${type}-${color.replace('#', '')}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`${type} scientific illustration`}
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="50" fill={`url(#${glowId})`} />

      {type === 'rod' && (
        <g>
          {/* Flagella */}
          <path d="M22 60 C12 52, 8 68, 2 60" stroke={color} strokeWidth="1.6" strokeOpacity="0.6" strokeLinecap="round" />
          <path d="M23 55 C14 44, 10 54, 4 46" stroke={color} strokeWidth="1.3" strokeOpacity="0.45" strokeLinecap="round" />
          <path d="M23 65 C14 76, 10 66, 4 74" stroke={color} strokeWidth="1.3" strokeOpacity="0.45" strokeLinecap="round" />
          {/* Capsule */}
          <rect x="24" y="42" width="72" height="36" rx="18" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="2.2" />
          <rect x="30" y="48" width="60" height="24" rx="12" stroke={color} strokeWidth="1" strokeOpacity="0.45" strokeDasharray="3 3" />
          {/* Nucleoid */}
          <path d="M40 60 C46 53, 53 67, 60 58 C67 50, 74 66, 80 60" stroke={color} strokeWidth="2" strokeLinecap="round" strokeOpacity="0.85" />
          {/* Ribosomes */}
          <circle cx="38" cy="54" r="1.6" fill={color} fillOpacity="0.7" />
          <circle cx="51" cy="67" r="1.5" fill={color} fillOpacity="0.7" />
          <circle cx="71" cy="52" r="1.6" fill={color} fillOpacity="0.7" />
          <circle cx="82" cy="66" r="1.5" fill={color} fillOpacity="0.7" />
        </g>
      )}

      {type === 'coccus' && (
        <g>
          <circle cx="48" cy="52" r="21" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="2" />
          <circle cx="48" cy="52" r="13" stroke={color} strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="45" cy="49" r="3" fill={color} fillOpacity="0.5" />
          <circle cx="74" cy="67" r="19" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="2" />
          <circle cx="74" cy="67" r="11" stroke={color} strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="72" cy="65" r="2.8" fill={color} fillOpacity="0.5" />
        </g>
      )}

      {type === 'alga' && (
        <g>
          {/* Twin anterior flagella */}
          <path d="M56 34 C46 18, 30 22, 22 12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.8" />
          <path d="M64 34 C74 18, 90 22, 98 12" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.8" />
          {/* Cell wall */}
          <ellipse cx="60" cy="64" rx="28" ry="32" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="2.2" />
          {/* Cup-shaped chloroplast */}
          <path
            d="M39 58 C39 84, 81 84, 81 58 C81 74, 71 75, 60 75 C49 75, 39 74, 39 58 Z"
            fill={color}
            fillOpacity="0.34"
            stroke={color}
            strokeWidth="1.4"
          />
          {/* Pyrenoid */}
          <circle cx="60" cy="81" r="6" fill={color} fillOpacity="0.28" stroke={color} strokeWidth="1.4" />
          {/* Nucleus */}
          <circle cx="60" cy="56" r="8" fill="#B698F5" fillOpacity="0.32" stroke="#B698F5" strokeWidth="1.5" />
          {/* Eyespot */}
          <circle cx="75" cy="49" r="3" fill="#F2C572" />
        </g>
      )}

      {type === 'ciliate' && (
        <g>
          {/* Slipper silhouette */}
          <path
            d="M28 72 C18 52, 34 28, 66 28 C90 28, 102 44, 96 62 C90 80, 56 96, 36 86 C31 83, 30 78, 28 72 Z"
            fill={color}
            fillOpacity="0.12"
            stroke={color}
            strokeWidth="2.1"
          />
          {/* Cilia ring */}
          {Array.from({ length: 18 }).map((_, i) => {
            const angle = (i / 18) * Math.PI * 2;
            const x1 = 62 + Math.cos(angle) * 35;
            const y1 = 58 + Math.sin(angle) * 29;
            const x2 = 62 + Math.cos(angle) * 41;
            const y2 = 58 + Math.sin(angle) * 34;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={color}
                strokeWidth="1.2"
                strokeOpacity="0.55"
                strokeLinecap="round"
              />
            );
          })}
          {/* Oral groove */}
          <path d="M36 52 C48 60, 58 58, 64 52" stroke={color} strokeWidth="1.5" strokeOpacity="0.7" fill="none" />
          {/* Macronucleus */}
          <ellipse cx="68" cy="57" rx="11" ry="8" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.3" />
          {/* Food & contractile vacuoles */}
          <circle cx="48" cy="70" r="4.5" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
          <circle cx="80" cy="43" r="4" stroke="#F2C572" strokeWidth="1.2" strokeOpacity="0.85" />
        </g>
      )}

      {type === 'yeast' && (
        <g>
          {/* Parent cell */}
          <ellipse cx="52" cy="64" rx="25" ry="28" fill={color} fillOpacity="0.13" stroke={color} strokeWidth="2.2" />
          {/* Bud */}
          <ellipse cx="78" cy="42" rx="13" ry="15" transform="rotate(24 78 42)" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2" />
          {/* Central vacuole */}
          <circle cx="47" cy="68" r="10" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.2" strokeOpacity="0.65" />
          {/* Nucleus */}
          <circle cx="62" cy="57" r="6" fill="#B698F5" fillOpacity="0.34" stroke="#B698F5" strokeWidth="1.4" />
          <circle cx="78" cy="43" r="4" fill="#B698F5" fillOpacity="0.3" stroke="#B698F5" strokeWidth="1.1" />
        </g>
      )}

      {type === 'hypha' && (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 92 C35 78, 48 64, 62 56 C76 48, 86 38, 100 22" stroke={color} strokeWidth="4" strokeOpacity="0.85" fill="none" />
          <path d="M46 68 C42 52, 34 38, 22 26" stroke={color} strokeWidth="3.2" strokeOpacity="0.75" fill="none" />
          <path d="M62 56 C78 62, 90 70, 102 82" stroke={color} strokeWidth="3" strokeOpacity="0.72" fill="none" />
          <path d="M36 44 C48 40, 52 30, 54 20" stroke={color} strokeWidth="2.2" strokeOpacity="0.6" fill="none" />
          {/* Spores */}
          <circle cx="100" cy="22" r="5" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.5" />
          <circle cx="22" cy="26" r="4.5" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.5" />
          <circle cx="102" cy="82" r="4.5" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.5" />
          <circle cx="54" cy="20" r="3.5" fill="#B698F5" fillOpacity="0.42" stroke="#B698F5" strokeWidth="1.3" />
          {/* Septa markers */}
          <circle cx="50" cy="64" r="2" fill="#122338" stroke={color} strokeWidth="1" />
          <circle cx="76" cy="46" r="2" fill="#122338" stroke={color} strokeWidth="1" />
        </g>
      )}

      {type === 'phage' && (
        <g>
          {/* Icosahedral head */}
          <polygon
            points="60,16 80,28 80,50 60,62 40,50 40,28"
            fill={color}
            fillOpacity="0.16"
            stroke={color}
            strokeWidth="2.2"
          />
          <line x1="60" y1="16" x2="60" y2="62" stroke={color} strokeWidth="1" strokeOpacity="0.35" />
          <line x1="40" y1="28" x2="80" y2="50" stroke={color} strokeWidth="1" strokeOpacity="0.35" />
          <line x1="80" y1="28" x2="40" y2="50" stroke={color} strokeWidth="1" strokeOpacity="0.35" />
          {/* DNA inside head */}
          <path d="M51 32 C58 28, 62 40, 69 36 C66 46, 54 44, 52 50" stroke="#5CE6C6" strokeWidth="1.4" strokeOpacity="0.78" fill="none" />
          {/* Sheath */}
          <rect x="55" y="62" width="10" height="26" rx="2" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.8" />
          <line x1="55" y1="69" x2="65" y2="69" stroke={color} strokeWidth="1.2" />
          <line x1="55" y1="76" x2="65" y2="76" stroke={color} strokeWidth="1.2" />
          <line x1="55" y1="83" x2="65" y2="83" stroke={color} strokeWidth="1.2" />
          {/* Baseplate & tail fibers */}
          <path d="M50 88 L70 88" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M52 88 L36 96 L28 106" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M55 88 L43 100 L40 109" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
          <path d="M68 88 L84 96 L92 106" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M65 88 L77 100 L80 109" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.75" />
        </g>
      )}

      {type === 'archaeon' && (
        <g>
          {/* S-layer crystalline outer hexagon */}
          <rect x="29" y="42" width="62" height="36" rx="18" fill={color} fillOpacity="0.14" stroke={color} strokeWidth="2" strokeDasharray="6 3" />
          <rect x="35" y="47" width="50" height="26" rx="13" fill={color} fillOpacity="0.12" stroke={color} strokeWidth="1.6" />
          <circle cx="48" cy="60" r="4" fill={color} fillOpacity="0.45" />
          <circle cx="60" cy="60" r="5" fill="#5CE6C6" fillOpacity="0.5" />
          <circle cx="72" cy="60" r="4" fill={color} fillOpacity="0.45" />
          {/* Archallum */}
          <path d="M91 58 C100 50, 106 68, 114 58" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
        </g>
      )}

      {(type === 'spiral' || type === 'filament') && (
        <g>
          <path
            d="M22 68 C32 34, 48 86, 60 56 C72 28, 86 80, 98 48"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeOpacity="0.25"
            fill="none"
          />
          <path
            d="M22 68 C32 34, 48 86, 60 56 C72 28, 86 80, 98 48"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M98 48 C105 42, 110 52, 115 44" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" fill="none" />
        </g>
      )}

      {type === 'colony' && (
        <g>
          <circle cx="60" cy="60" r="36" fill={color} fillOpacity="0.08" stroke={color} strokeWidth="1.4" strokeDasharray="4 4" />
          {[
            [48, 48, 8],
            [68, 46, 9],
            [58, 63, 10],
            [44, 68, 7.5],
            [74, 69, 8.5],
            [59, 41, 6.5],
          ].map(([cx, cy, r], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={r}
              fill={color}
              fillOpacity="0.28"
              stroke={color}
              strokeWidth="1.5"
            />
          ))}
        </g>
      )}

      {type === 'rod-virus' && (
        <g transform="rotate(-24 60 60)">
          <rect x="18" y="50" width="84" height="20" rx="5" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="2" />
          {Array.from({ length: 11 }).map((_, i) => (
            <line
              key={i}
              x1={25 + i * 7}
              y1="50"
              x2={25 + i * 7}
              y2="70"
              stroke={color}
              strokeWidth="1.1"
              strokeOpacity="0.55"
            />
          ))}
          <path d="M22 60 Q 60 54 98 60" stroke="#5CE6C6" strokeWidth="1.5" strokeOpacity="0.82" fill="none" />
        </g>
      )}
    </svg>
  );
};
