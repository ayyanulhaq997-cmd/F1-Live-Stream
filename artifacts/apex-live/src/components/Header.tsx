import React from 'react';
import { LiveIndicator } from './LiveIndicator';

function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export type DirectorMode = 'race' | 'driver' | 'stats';

interface HeaderProps {
  lap: number;
  totalLaps: number;
  timeSeconds: number;
  directorMode: DirectorMode;
  onDirectorModeChange: (mode: DirectorMode) => void;
  dataBindingVisible: boolean;
  onToggleDataBinding: () => void;
}

const MODES: { key: DirectorMode; label: string }[] = [
  { key: 'race',   label: 'RACE'   },
  { key: 'driver', label: 'DRIVER' },
  { key: 'stats',  label: 'STATS'  },
];

export function Header({
  lap, totalLaps, timeSeconds,
  directorMode, onDirectorModeChange,
  dataBindingVisible, onToggleDataBinding,
}: HeaderProps) {
  return (
    <header className="h-[60px] w-full bg-card border-b border-border flex items-center justify-between px-5 shrink-0 relative z-10 gap-4">

      {/* Left: branding + race info */}
      <div className="flex items-center gap-3 min-w-0 flex-shrink-0">
        <div className="text-racing-red font-black text-2xl italic tracking-tighter leading-none">APEX LIVE</div>
        <div className="w-px h-5 bg-border" />
        <div className="text-white/60 font-semibold tracking-wide text-sm whitespace-nowrap">
          ROUND 12 · MONACO GRAND PRIX
        </div>
      </div>

      {/* Center: lap counter */}
      <div className="flex justify-center flex-1">
        <div className="text-3xl font-black text-white tracking-widest bg-background/50 px-6 py-0.5 rounded">
          LAP {lap} <span className="text-white/35">/ {totalLaps}</span>
        </div>
      </div>

      {/* Right: director switcher + data toggle + timer + LIVE */}
      <div className="flex items-center gap-2 flex-shrink-0">

        {/* Director Mode label */}
        <span className="text-[9px] text-white/25 tracking-[0.25em] font-black hidden lg:block">DIRECTOR</span>

        {/* View switcher */}
        <div
          className="flex items-center bg-background/80 border border-border rounded overflow-hidden text-[10px] font-black tracking-[0.12em]"
          data-testid="director-mode-switcher"
        >
          {MODES.map(({ key, label }) => (
            <button
              key={key}
              data-testid={`director-mode-${key}`}
              onClick={() => onDirectorModeChange(key)}
              className={`px-3 py-2 transition-all duration-200 ${
                directorMode === key
                  ? 'bg-electric-blue text-[#050505]'
                  : 'text-white/35 hover:text-white/70 hover:bg-white/5'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Data Binding toggle */}
        <button
          data-testid="toggle-data-binding"
          onClick={onToggleDataBinding}
          className={`px-3 py-2 text-[10px] font-black tracking-[0.15em] border rounded transition-all duration-200 ${
            dataBindingVisible
              ? 'bg-neon-green/15 border-neon-green/50 text-neon-green shadow-[0_0_12px_rgba(0,255,133,0.2)]'
              : 'border-border text-white/30 hover:text-white/60 hover:border-white/20'
          }`}
        >
          DATA
        </button>

        {/* Race timer */}
        <div className="font-mono text-lg text-white font-bold tracking-widest tabular-nums">
          {formatTime(timeSeconds)}
        </div>

        <LiveIndicator />
      </div>
    </header>
  );
}
