import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RaceEvent, Driver } from '../hooks/useRaceSimulation';

interface EventOverlayProps {
  event: RaceEvent | null;
  drivers: Driver[];
}

export function EventOverlay({ event, drivers }: EventOverlayProps) {
  const d1 = event?.driverId ? drivers.find(d => d.id === event.driverId) : null;
  const d2 = event?.driver2Id ? drivers.find(d => d.id === event.driver2Id) : null;

  // Pre-generate speed lines once per component mount (fresh each event appearance)
  const speedLines = useMemo(() =>
    Array.from({ length: 24 }, () => ({
      top: Math.random() * 100,
      opacity: 0.12 + Math.random() * 0.45,
      duration: 0.18 + Math.random() * 0.22,
      delay: Math.random() * 0.45,
      height: Math.random() > 0.78 ? 2 : 1,
    })),
  []);

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          key={event.id}
          className="absolute inset-0 z-50 overflow-hidden pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15, exit: { duration: 0.5 } }}
        >

          {/* ─── FASTEST LAP ─────────────────────────────────────── */}
          {event.type === 'FASTEST_LAP' && d1 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/65">
              {/* Radial green glow */}
              <motion.div
                className="absolute inset-0"
                style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 45%, rgba(0,255,133,0.18) 0%, transparent 70%)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              />

              {/* Horizontal light sweep */}
              <motion.div
                className="absolute top-0 bottom-0 w-[350px] pointer-events-none"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(0,255,133,0.22), transparent)' }}
                initial={{ left: '-25%' }}
                animate={{ left: '115%' }}
                transition={{ duration: 0.75, ease: 'easeInOut', delay: 0.08 }}
              />

              {/* Top-left badge */}
              <motion.div
                className="absolute top-8 left-8 border-l-[3px] pl-3"
                style={{ borderColor: '#00FF85' }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <div className="text-[10px] tracking-[0.35em] font-black" style={{ color: '#00FF85' }}>
                  FASTEST LAP
                </div>
                <div className="text-[9px] tracking-widest text-white/40 font-bold">{d1.team}</div>
              </motion.div>

              {/* Driver name — big */}
              <motion.div
                className="font-black leading-none tracking-tighter"
                style={{
                  fontSize: 'clamp(4rem, 9vw, 9rem)',
                  color: '#00FF85',
                  textShadow: '0 0 40px rgba(0,255,133,0.9), 0 0 100px rgba(0,255,133,0.4)',
                }}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                {d1.name}
              </motion.div>

              {/* Lap time */}
              <motion.div
                className="font-mono font-black text-white mt-3 tabular-nums"
                style={{ fontSize: 'clamp(2rem, 4vw, 4rem)' }}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.22, duration: 0.4 }}
              >
                {event.text}
              </motion.div>

              {/* Bottom label bar */}
              <motion.div
                className="mt-6 text-[10px] tracking-[0.5em] font-black border px-10 py-2"
                style={{ color: '#00FF85', borderColor: 'rgba(0,255,133,0.35)' }}
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.38, duration: 0.3 }}
              >
                FASTEST LAP
              </motion.div>
            </div>
          )}

          {/* ─── OVERTAKE ────────────────────────────────────────── */}
          {event.type === 'OVERTAKE' && d1 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/72">
              {/* Speed lines streaming across */}
              {speedLines.map((line, i) => (
                <motion.div
                  key={i}
                  className="absolute left-0 right-0"
                  style={{
                    top: `${line.top}%`,
                    height: `${line.height}px`,
                    backgroundColor: '#00FF85',
                  }}
                  initial={{ scaleX: 0, opacity: 0, transformOrigin: 'left' }}
                  animate={{
                    scaleX: [0, 1, 1, 0],
                    opacity: [0, line.opacity, line.opacity, 0],
                  }}
                  transition={{
                    duration: line.duration * 5,
                    delay: line.delay,
                    times: [0, 0.25, 0.75, 1],
                    repeat: Infinity,
                    repeatDelay: Math.random() * 0.2,
                  }}
                />
              ))}

              {/* Neon green frame */}
              <motion.div
                className="absolute inset-6 border-2"
                style={{ borderColor: 'rgba(0,255,133,0.25)' }}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              />

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center gap-4">
                <motion.div
                  className="text-[9px] tracking-[0.55em] font-black"
                  style={{ color: '#00FF85' }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  OVERTAKE
                </motion.div>

                <div className="flex items-center gap-6 lg:gap-10">
                  <motion.div
                    className="font-black italic tracking-tighter leading-none"
                    style={{
                      fontSize: 'clamp(2.5rem, 6vw, 6rem)',
                      color: d1.color,
                      textShadow: `0 0 24px ${d1.color}`,
                    }}
                    initial={{ x: -80, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 280, delay: 0.1 }}
                  >
                    {d1.name}
                  </motion.div>

                  <motion.div
                    className="flex flex-col items-center"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                  >
                    <span className="text-3xl font-black" style={{ color: '#00FF85' }}>▲</span>
                    <span className="text-[10px] font-black tracking-widest mt-1" style={{ color: '#00FF85' }}>
                      {event.text}
                    </span>
                  </motion.div>

                  {d2 && (
                    <motion.div
                      className="font-black italic tracking-tighter leading-none text-white/30"
                      style={{ fontSize: 'clamp(2.5rem, 6vw, 6rem)' }}
                      initial={{ x: 80, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 280, delay: 0.15 }}
                    >
                      {d2.name}
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ─── PIT STOP ────────────────────────────────────────── */}
          {event.type === 'PIT_STOP' && d1 && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-racing-red/15 backdrop-blur-sm">
              {/* Top accent bar */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-[3px] bg-racing-red"
                style={{ boxShadow: '0 0 12px rgba(255,45,45,0.8)' }}
                initial={{ scaleX: 0, transformOrigin: 'left' }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
              />

              <motion.div
                className="text-[9px] tracking-[0.5em] font-black text-racing-red mb-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                PIT STOP
              </motion.div>

              <motion.div
                className="font-black text-white tracking-tighter mb-8"
                style={{
                  fontSize: 'clamp(3rem, 7vw, 7rem)',
                  textShadow: '0 0 30px rgba(255,45,45,0.4)',
                }}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {d1.name}
              </motion.div>

              {/* Stylised wheels — 2×2 grid */}
              <div className="grid grid-cols-2 gap-8 mb-6">
                {[0, 1, 2, 3].map(i => (
                  <div key={i} className="relative w-[70px] h-[70px] flex items-center justify-center">
                    {/* Outer tyre */}
                    <div className="absolute inset-0 rounded-full border-[5px] border-white/15" />
                    {/* Rotating rim */}
                    <motion.div
                      className="absolute inset-2 rounded-full border-[4px] border-dashed border-racing-red"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.7, repeat: Infinity, ease: 'linear', delay: i * 0.08 }}
                    />
                    {/* Hub */}
                    <div
                      className="w-5 h-5 rounded-full bg-white/20 relative z-10"
                      style={{ boxShadow: '0 0 6px rgba(255,45,45,0.5)' }}
                    />
                  </div>
                ))}
              </div>

              <motion.div
                className="text-[10px] font-bold tracking-[0.35em] text-white/50 border border-white/15 px-6 py-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                FRESH MEDIUM TIRES
              </motion.div>
            </div>
          )}

          {/* ─── SAFETY CAR ──────────────────────────────────────── */}
          {event.type === 'SAFETY_CAR' && (
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Animated diagonal yellow stripes */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'repeating-linear-gradient(-45deg, rgba(255,215,0,0.13) 0px, rgba(255,215,0,0.13) 20px, transparent 20px, transparent 40px)',
                  backgroundSize: '56px 56px',
                  animation: 'safetyStripe 0.9s linear infinite',
                }}
              />

              {/* Pulsing yellow border */}
              <motion.div
                className="absolute inset-4 border-4"
                style={{ borderColor: '#FFD700' }}
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />

              {/* Main text */}
              <div className="relative z-10 flex flex-col items-center">
                <motion.div
                  className="font-black tracking-tighter text-center"
                  style={{
                    fontSize: 'clamp(4rem, 9vw, 9rem)',
                    color: '#FFD700',
                    textShadow: '0 0 40px rgba(255,215,0,0.9), 0 0 100px rgba(255,215,0,0.4)',
                  }}
                  animate={{ opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                >
                  SAFETY CAR
                </motion.div>
                <motion.div
                  className="text-2xl font-black tracking-[0.5em] mt-2"
                  style={{ color: 'rgba(255,215,0,0.65)' }}
                  animate={{ opacity: [0.45, 1, 0.45] }}
                  transition={{ duration: 1.4, repeat: Infinity, delay: 0.2 }}
                >
                  DEPLOYED
                </motion.div>
              </div>
            </div>
          )}

        </motion.div>
      )}
    </AnimatePresence>
  );
}
