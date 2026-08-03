import React from 'react';

interface TrackMapProps {
  onTriggerOvertake: () => void;
  onTriggerPitStop: () => void;
  onTriggerFastestLap: () => void;
}

export function TrackMap({ onTriggerOvertake, onTriggerPitStop, onTriggerFastestLap }: TrackMapProps) {
  const path = "M 150,300 C 150,150 300,100 400,150 C 500,200 550,150 600,100 C 650,50 800,150 750,350 C 700,550 500,450 450,400 C 400,350 250,500 150,300 Z";
  
  return (
    <div className="flex-1 flex flex-col h-full bg-background relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* SVG Track Map */}
      <div className="flex-1 relative flex items-center justify-center min-h-0">
        <svg viewBox="0 0 900 600" className="w-full h-full p-8 max-h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
          {/* Track Outline (thick) */}
          <path d={path} fill="none" stroke="#222" strokeWidth="24" strokeLinejoin="round" strokeLinecap="round" />
          
          {/* Track Inner Line (thin) */}
          <path d={path} fill="none" stroke="#555" strokeWidth="2" strokeDasharray="8 8" />

          {/* Cars animated along the path */}
          {/* CSS offset-path is tricky to inline with React if not careful, we'll use a style block below */}
          <circle className="car-marker car-1" r="8" fill="#0600EF" />
          <circle className="car-marker car-2" r="8" fill="#00D2BE" />
          <circle className="car-marker car-3" r="8" fill="#DC0000" />
          <circle className="car-marker car-4" r="8" fill="#FF8000" />
          
          <style dangerouslySetInnerHTML={{__html: `
            .car-marker {
              offset-path: path('${path}');
              animation: move-car linear infinite;
            }
            .car-1 { animation-duration: 15s; animation-delay: 0s; }
            .car-2 { animation-duration: 15.2s; animation-delay: -2s; }
            .car-3 { animation-duration: 15.5s; animation-delay: -4s; }
            .car-4 { animation-duration: 15.1s; animation-delay: -6s; }

            @keyframes move-car {
              0% { offset-distance: 0%; }
              100% { offset-distance: 100%; }
            }
          `}} />
        </svg>
      </div>

      {/* Trigger Buttons Panel */}
      <div className="h-[100px] shrink-0 bg-card border-t border-border p-4 flex gap-4 items-center justify-center relative z-10">
        <button 
          onClick={onTriggerOvertake}
          className="flex-1 max-w-[240px] h-full bg-background border border-electric-blue/50 text-electric-blue font-bold tracking-widest hover:bg-electric-blue/10 hover:border-electric-blue transition-all active:scale-95 shadow-[0_0_15px_rgba(0,168,255,0)] hover:shadow-[0_0_15px_rgba(0,168,255,0.3)]"
        >
          TRIGGER OVERTAKE
        </button>
        <button 
          onClick={onTriggerPitStop}
          className="flex-1 max-w-[240px] h-full bg-background border border-racing-red/50 text-racing-red font-bold tracking-widest hover:bg-racing-red/10 hover:border-racing-red transition-all active:scale-95 shadow-[0_0_15px_rgba(255,45,45,0)] hover:shadow-[0_0_15px_rgba(255,45,45,0.3)]"
        >
          PIT STOP
        </button>
        <button 
          onClick={onTriggerFastestLap}
          className="flex-1 max-w-[240px] h-full bg-background border border-neon-green/50 text-neon-green font-bold tracking-widest hover:bg-neon-green/10 hover:border-neon-green transition-all active:scale-95 shadow-[0_0_15px_rgba(0,255,133,0)] hover:shadow-[0_0_15px_rgba(0,255,133,0.3)]"
        >
          FASTEST LAP
        </button>
      </div>
    </div>
  );
}
