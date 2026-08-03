import React from 'react';

export function LiveIndicator() {
  return (
    <div className="flex items-center gap-2 bg-racing-red/10 px-3 py-1.5 rounded border border-racing-red/20">
      {/* Pulsing dot with 3 expanding rings */}
      <div className="relative w-4 h-4 flex-shrink-0 flex items-center justify-center">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="absolute inset-0 rounded-full border border-racing-red"
            style={{ animation: `liveRing 2s ease-out infinite ${i * 0.67}s` }}
          />
        ))}
        {/* Core glow dot */}
        <div
          className="relative z-10 w-2.5 h-2.5 rounded-full bg-racing-red"
          style={{ boxShadow: '0 0 5px #FF2D2D, 0 0 14px rgba(255,45,45,0.7), 0 0 28px rgba(255,45,45,0.3)' }}
        />
      </div>
      <span className="text-racing-red font-black tracking-[0.2em] text-sm">LIVE</span>
    </div>
  );
}
