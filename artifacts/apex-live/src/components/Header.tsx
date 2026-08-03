import React from 'react';

function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

export function Header({ lap, totalLaps, timeSeconds }: { lap: number; totalLaps: number; timeSeconds: number }) {
  return (
    <header className="h-[60px] w-full bg-card border-b border-border flex items-center justify-between px-6 shrink-0 relative z-10">
      <div className="flex items-center gap-4 flex-1">
        <div className="flex items-center gap-2">
          <div className="text-racing-red font-black text-2xl italic tracking-tighter">APEX LIVE</div>
        </div>
        <div className="w-[1px] h-6 bg-border mx-2"></div>
        <div className="text-white/80 font-medium tracking-wide">ROUND 12 · MONACO GRAND PRIX</div>
      </div>

      <div className="flex-1 flex justify-center">
        <div className="text-3xl font-black text-white tracking-widest bg-background/50 px-6 py-1 rounded shadow-inner">
          LAP {lap} <span className="text-white/40">/ {totalLaps}</span>
        </div>
      </div>

      <div className="flex-1 flex justify-end items-center gap-6">
        <div className="font-mono text-xl text-white font-bold tracking-widest">
          {formatTime(timeSeconds)}
        </div>
        <div className="flex items-center gap-2 bg-racing-red/10 px-3 py-1 rounded border border-racing-red/20">
          <div className="w-2.5 h-2.5 rounded-full bg-racing-red animate-pulse-live"></div>
          <span className="text-racing-red font-bold tracking-widest text-sm">LIVE</span>
        </div>
      </div>
    </header>
  );
}
