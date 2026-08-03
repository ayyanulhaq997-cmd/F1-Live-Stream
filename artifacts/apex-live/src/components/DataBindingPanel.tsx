import React, { useEffect, useRef, useState } from 'react';

export interface RaceDataSnapshot {
  lap: number;
  driver: string;
  position: number;
  event: string;
}

interface DataBindingPanelProps {
  raceData: RaceDataSnapshot;
  visible: boolean;
}

export function DataBindingPanel({ raceData, visible }: DataBindingPanelProps) {
  const [highlighted, setHighlighted] = useState<Set<string>>(new Set());
  const prevRef = useRef<RaceDataSnapshot>(raceData);

  useEffect(() => {
    const changed = new Set<string>();
    (Object.keys(raceData) as (keyof RaceDataSnapshot)[]).forEach(k => {
      if (raceData[k] !== prevRef.current[k]) changed.add(k);
    });
    if (changed.size > 0) {
      setHighlighted(changed);
      const t = setTimeout(() => setHighlighted(new Set()), 700);
      prevRef.current = { ...raceData };
      return () => clearTimeout(t);
    }
    prevRef.current = { ...raceData };
  }, [raceData]);

  if (!visible) return null;

  const renderValue = (value: string | number) =>
    typeof value === 'string' ? `"${value}"` : `${value}`;

  const getValueColor = (key: string, highlighted: boolean) => {
    if (highlighted) return '#00FF85';
    if (key === 'driver' || key === 'event') return '#FF8000';
    return '#00A8FF';
  };

  return (
    <div
      data-testid="data-binding-panel"
      className="absolute bottom-12 right-4 z-40 w-[290px] bg-[#080808] border border-neon-green/30 rounded-sm text-xs font-mono"
      style={{ boxShadow: '0 0 24px rgba(0,255,133,0.12), 0 4px 20px rgba(0,0,0,0.8)' }}
    >
      {/* Header */}
      <div className="px-3 py-2 border-b border-neon-green/20 flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-neon-green" style={{ animation: 'liveRing 2s ease-out infinite', boxShadow: '0 0 4px #00FF85' }} />
        <span className="text-neon-green tracking-[0.25em] font-black text-[10px]">LIVE DATA BINDING</span>
        <div className="ml-auto text-white/20 text-[9px]">STATE MACHINE</div>
      </div>

      {/* Code display */}
      <div className="p-3 space-y-0.5 leading-relaxed">
        <div className="text-white/25">raceData = {'{'}</div>
        {(Object.entries(raceData) as [keyof RaceDataSnapshot, string | number][]).map(([k, v]) => {
          const isHighlighted = highlighted.has(k);
          return (
            <div
              key={k}
              className="pl-4 rounded-sm transition-all duration-200"
              style={{
                backgroundColor: isHighlighted ? 'rgba(0,255,133,0.07)' : 'transparent',
                borderLeft: isHighlighted ? '2px solid #00FF85' : '2px solid transparent',
              }}
            >
              <span style={{ color: '#569CD6' }}>{k}</span>
              <span className="text-white/30">: </span>
              <span style={{ color: getValueColor(k, isHighlighted), transition: 'color 0.2s' }}>
                {renderValue(v)}
              </span>
              <span className="text-white/20">,</span>
              {isHighlighted && (
                <span className="ml-2 text-[9px] text-neon-green animate-pulse">← updated</span>
              )}
            </div>
          );
        })}
        <div className="text-white/25">{'}'}</div>
      </div>

      {/* Footer */}
      <div className="px-3 py-1.5 border-t border-white/5 text-[9px] text-white/20 tracking-wider flex justify-between">
        <span>BOUND TO UI COMPONENTS</span>
        <span className="text-neon-green/50">REACTIVE</span>
      </div>
    </div>
  );
}
