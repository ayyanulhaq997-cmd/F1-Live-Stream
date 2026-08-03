import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RaceEvent, Driver } from '../hooks/useRaceSimulation';

interface EventOverlayProps {
  event: RaceEvent | null;
  drivers: Driver[];
}

export function EventOverlay({ event, drivers }: EventOverlayProps) {
  if (!event) return null;

  const d1 = event.driverId ? drivers.find(d => d.id === event.driverId) : null;
  const d2 = event.driver2Id ? drivers.find(d => d.id === event.driver2Id) : null;

  return (
    <AnimatePresence>
      {event && (
        <motion.div 
          className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {event.type === 'FASTEST_LAP' && d1 && (
            <div className="absolute inset-0 bg-neon-green/10 flex items-center justify-center">
              <motion.div 
                className="absolute inset-0 bg-neon-green/20"
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
              <div className="relative flex flex-col items-center z-10 mix-blend-plus-lighter">
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-8xl font-black text-neon-green tracking-tighter shadow-black drop-shadow-2xl"
                >
                  FASTEST LAP
                </motion.div>
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-4xl font-bold text-white mt-4 bg-black/50 px-8 py-2 border border-neon-green/50"
                >
                  {d1.name} <span className="text-neon-green ml-4">{event.text}</span>
                </motion.div>
              </div>
            </div>
          )}

          {event.type === 'PIT_STOP' && d1 && (
            <div className="absolute inset-0 bg-racing-red/20 flex flex-col items-center justify-center backdrop-blur-sm">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-7xl font-black text-racing-red tracking-tighter mb-8 shadow-black drop-shadow-2xl"
              >
                PIT STOP
              </motion.div>
              <div className="text-5xl font-bold text-white mb-12">{d1.name}</div>
              
              <div className="flex gap-8">
                {[0, 1, 2, 3].map(i => (
                  <motion.div
                    key={i}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 rounded-full border-4 border-dashed border-racing-red opacity-80"
                  />
                ))}
              </div>
            </div>
          )}

          {event.type === 'OVERTAKE' && d1 && (
            <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center backdrop-blur-md">
              <motion.div 
                className="absolute inset-0 border-[16px] border-neon-green/40"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              />
              <div className="flex items-center gap-12 text-6xl font-black text-white italic tracking-tighter">
                <motion.div 
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ type: "spring" }}
                  style={{ color: d1.color }}
                >
                  {d1.name}
                </motion.div>
                
                <div className="text-neon-green">OVERTAKES</div>
                
                {d2 && (
                  <motion.div 
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ type: "spring", delay: 0.1 }}
                    className="text-white/50"
                  >
                    {d2.name}
                  </motion.div>
                )}
              </div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-8 text-3xl font-bold text-neon-green border border-neon-green px-6 py-2"
              >
                {event.text}
              </motion.div>
            </div>
          )}

          {event.type === 'SAFETY_CAR' && (
            <div className="absolute inset-0 bg-warning-yellow/30 flex items-center justify-center backdrop-blur-sm">
              <motion.div 
                className="absolute inset-0 border-[24px] border-warning-yellow"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <motion.div 
                className="text-8xl font-black text-warning-yellow tracking-tighter text-center"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                SAFETY CAR<br/>DEPLOYED
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
