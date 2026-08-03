import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Driver } from '../hooks/useRaceSimulation';

interface StandingsProps {
  drivers: Driver[];
  selectedDriverId: string;
  onSelectDriver: (id: string) => void;
}

export function Standings({ drivers, selectedDriverId, onSelectDriver }: StandingsProps) {
  return (
    <div className="w-[280px] flex flex-col gap-1 p-4 h-full overflow-hidden shrink-0 relative z-10 border-r border-border bg-background">
      <div className="text-xs text-white/50 tracking-widest mb-2 px-2 flex justify-between">
        <span>POS</span>
        <span>DRIVER / GAP</span>
      </div>
      
      <div className="flex-1 relative">
        <AnimatePresence>
          {drivers.map((driver) => {
            const isSelected = driver.id === selectedDriverId;
            return (
              <motion.div
                key={driver.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                onClick={() => onSelectDriver(driver.id)}
                className={`
                  flex items-stretch h-12 mb-1 cursor-pointer overflow-hidden rounded-sm transition-colors duration-200
                  ${isSelected ? 'bg-electric-blue/10 border-electric-blue/30' : 'bg-card hover:bg-card/80 border-transparent'}
                  border
                `}
              >
                {/* Team Color Bar */}
                <div 
                  className="w-1.5 shrink-0" 
                  style={{ backgroundColor: driver.color }} 
                />
                
                {/* Position */}
                <div className="w-10 shrink-0 flex items-center justify-center font-mono font-bold text-lg bg-black/40">
                  {driver.position}
                </div>

                {/* Driver Info */}
                <div className="flex-1 flex flex-col justify-center px-3 overflow-hidden relative">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg leading-none truncate block">
                      {driver.name}
                    </span>
                    {driver.isFastestLap && (
                      <span className="w-2 h-2 rounded-full bg-neon-green shrink-0 shadow-[0_0_8px_var(--color-neon-green)]" />
                    )}
                  </div>
                  <span className="text-[10px] text-white/40 tracking-widest font-mono">
                    {driver.team}
                  </span>
                </div>

                {/* Gap */}
                <div className="shrink-0 flex items-center pr-3">
                  <span className={`font-mono text-sm font-bold ${driver.position === 1 ? 'text-neon-green' : 'text-white'}`}>
                    {driver.gap}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
