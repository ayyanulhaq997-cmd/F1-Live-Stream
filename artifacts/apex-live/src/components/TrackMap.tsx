import React from 'react';

interface TrackMapProps {
  onTriggerOvertake: () => void;
  onTriggerPitStop: () => void;
  onTriggerFastestLap: () => void;
  onTriggerSafetyCar: () => void;
}

export function TrackMap({
  onTriggerOvertake,
  onTriggerPitStop,
  onTriggerFastestLap,
  onTriggerSafetyCar,
}: TrackMapProps) {
  const path =
    'M 150,300 C 150,150 300,100 400,150 C 500,200 550,150 600,100 C 650,50 800,150 750,350 C 700,550 500,450 450,400 C 400,350 250,500 150,300 Z';

  return (
    <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* SVG circuit */}
      <div className="flex-1 relative flex items-center justify-center min-h-0">
        <svg
          viewBox="0 0 900 600"
          className="w-full h-full p-8 max-h-full"
          style={{ filter: 'drop-shadow(0 0 18px rgba(255,255,255,0.07))' }}
        >
          {/* Track base (thick dark) */}
          <path d={path} fill="none" stroke="#1c1c1c" strokeWidth="28" strokeLinejoin="round" strokeLinecap="round" />
          {/* Track surface */}
          <path d={path} fill="none" stroke="#2a2a2a" strokeWidth="22" strokeLinejoin="round" strokeLinecap="round" />
          {/* Centre dashed line */}
          <path d={path} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" strokeDasharray="10 10" />
          {/* Outer kerb line */}
          <path d={path} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="28" strokeLinejoin="round" strokeLinecap="round" />

          {/* Car markers — animated along the path */}
          <circle className="car-marker car-1" r="7" fill="#0600EF" />
          <circle className="car-marker car-2" r="7" fill="#00D2BE" />
          <circle className="car-marker car-3" r="7" fill="#DC0000" />
          <circle className="car-marker car-4" r="7" fill="#FF8000" />
          <circle className="car-marker car-5" r="6" fill="#006F62" />

          <style dangerouslySetInnerHTML={{ __html: `
            .car-marker {
              offset-path: path('${path}');
              animation: move-car linear infinite;
              filter: drop-shadow(0 0 5px currentColor);
            }
            .car-1 { animation-duration: 14.8s;  animation-delay:    0s; }
            .car-2 { animation-duration: 14.95s; animation-delay:  -2.1s; }
            .car-3 { animation-duration: 15.3s;  animation-delay:  -4.3s; }
            .car-4 { animation-duration: 15.05s; animation-delay:  -6.2s; }
            .car-5 { animation-duration: 15.6s;  animation-delay:  -8.5s; }
            @keyframes move-car {
              0%   { offset-distance: 0%;   }
              100% { offset-distance: 100%; }
            }
          `}} />
        </svg>
      </div>

      {/* Trigger buttons */}
      <div className="h-[90px] shrink-0 bg-card border-t border-border px-4 py-3 flex gap-3 items-center justify-center relative z-10">
        {[
          { label: 'TRIGGER OVERTAKE', color: '#00A8FF', fn: onTriggerOvertake, testId: 'btn-overtake' },
          { label: 'PIT STOP',         color: '#FF2D2D', fn: onTriggerPitStop,   testId: 'btn-pitstop'  },
          { label: 'FASTEST LAP',      color: '#00FF85', fn: onTriggerFastestLap,testId: 'btn-fastestlap'},
          { label: 'SAFETY CAR',       color: '#FFD700', fn: onTriggerSafetyCar, testId: 'btn-safetycar'},
        ].map(({ label, color, fn, testId }) => (
          <button
            key={label}
            data-testid={testId}
            onClick={fn}
            className="flex-1 h-full bg-background font-black tracking-widest text-sm transition-all duration-150 active:scale-95 rounded-sm border"
            style={{
              color,
              borderColor: `${color}55`,
              boxShadow: 'none',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = `0 0 16px ${color}44`;
              (e.currentTarget as HTMLButtonElement).style.borderColor = color;
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = `${color}12`;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
              (e.currentTarget as HTMLButtonElement).style.borderColor = `${color}55`;
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--color-background)';
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
