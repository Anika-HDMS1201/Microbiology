import React from 'react';
import { useApp } from '../context/AppContext';

interface DepthToggleProps {
  compact?: boolean;
  className?: string;
}

export const DepthToggle: React.FC<DepthToggleProps> = ({ compact = false, className = '' }) => {
  const { depth, setDepth } = useApp();

  return (
    <div
      className={`inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-[#162C47]/85 border border-[#B6D6F2]/20 ${className}`}
      role="group"
      aria-label="Reading depth"
    >
      <button
        type="button"
        onClick={() => setDepth('simple')}
        aria-pressed={depth === 'simple'}
        className={`whitespace-nowrap shrink-0 rounded-md font-medium transition-colors duration-150 ${
          compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs'
        } ${
          depth === 'simple'
            ? 'bg-[#5CE6C6] text-[#0F2034]'
            : 'text-[#B6CBE0] hover:text-[#F1F7FB]'
        }`}
      >
        Simple
      </button>
      <button
        type="button"
        onClick={() => setDepth('deep')}
        aria-pressed={depth === 'deep'}
        className={`whitespace-nowrap shrink-0 rounded-md font-medium transition-colors duration-150 ${
          compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs'
        } ${
          depth === 'deep'
            ? 'bg-[#B698F5] text-[#0F2034]'
            : 'text-[#B6CBE0] hover:text-[#F1F7FB]'
        }`}
      >
        Deep Dive
      </button>
    </div>
  );
};
