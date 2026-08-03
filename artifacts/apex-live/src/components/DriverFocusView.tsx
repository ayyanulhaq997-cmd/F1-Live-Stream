import React, { useEffect, useRef, useState } from 'react';
import { Driver } from '../hooks/useRaceSimulation';

export function DriverFocusView({ driver }: { driver?: Driver }) {
  const [speed, setSpeed] = useState(240);
  const [rpm, setRpm] = useState(10500);
  const [drs, setDrs] = useState(false);
  const [fuel, setFuel] = useState(65.4);

  const speedRef = useRef(240);
  const targetSpeedRef = useRef(240);

  useEffect(() => {
    let animFrame: number;
    let lastTime = performance.now();
    const update = (time: number) => {
      const dt = time - lastTime;
      lastTime = time;
      if (Math.random() < 0.008) targetSpeedRef.current = 180 + Math.random() * 162;
      speedRef.current += (targetSpeedRef.current - speedRef.current) * (dt / 500);
      const baseRpm = 8000 + (speedRef.current / 350) * 4400;
      setSpeed(Math.round(speedRef.current));
      setRpm(Math.round(baseRpm + (Math.random() - 0.5) * 300));
      animFrame = requestAnimationFrame(update);
    };
    animFrame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setDrs(Math.random() > 0.6), 4000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setFuel(f => Math.max(0, f - 0.01)), 1000);
    return () => clearInterval(t);
  }, []);

  if (!driver) return (
    <div className="flex-1 flex items-center justify-center bg-background text-white/20 text-sm tracking-widest font-bold">
      SELECT DRIVER
    </div>
  );

  const rpmPercent = Math.min(100, Math.max(0, ((rpm - 8000) / 4400) * 100));
  const speedPercent = Math.min(100, Math.max(0, ((speed - 180) / 162) * 100));
  const arcR = 110;
  const arcCircumference = Math.PI * arcR;

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-background relative overflow-hidden" data-testid="driver-focus-view">
      {/* Subtle background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* Driver colour radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 60% 50% at 50% 40%, ${driver.color}14 0%, transparent 70%)` }}
      />

      <div className="relative z-10 flex flex-col items-center w-full px-10 gap-6">
        {/* Mode label */}
        <div className="text-[9px] tracking-[0.5em] text-white/25 font-black">DIRECTOR MODE — DRIVER FOCUS</div>

        {/* Driver name */}
        <div className="flex flex-col items-center">
          <div
            className="text-[4.5rem] lg:text-[6.5rem] font-black tracking-tighter leading-none"
            style={{ color: driver.color, textShadow: `0 0 40px ${driver.color}60, 0 0 80px ${driver.color}25` }}
          >
            {driver.name}
          </div>
          <div className="text-white/30 tracking-[0.4em] text-xs font-bold mt-1">
            {driver.team} · P{driver.position}
          </div>
        </div>

        {/* Speed + RPM row */}
        <div className="flex items-start justify-center gap-10 w-full max-w-2xl">
          {/* Speed */}
          <div className="flex flex-col items-center gap-1 flex-1">
            <div className="text-[9px] tracking-[0.4em] text-white/30 font-black">SPEED</div>
            <div className="flex items-end gap-2">
              <span className="text-[5.5rem] font-mono font-black tracking-tighter leading-none text-white">{speed}</span>
              <span className="text-xl text-white/35 font-bold mb-3">KM/H</span>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mt-1">
              <div
                className="h-full rounded-full transition-all duration-75"
                style={{ width: `${speedPercent}%`, backgroundColor: speed > 300 ? '#FF2D2D' : '#00A8FF' }}
              />
            </div>
          </div>

          {/* RPM arc */}
          <div className="flex flex-col items-center gap-1">
            <div className="text-[9px] tracking-[0.4em] text-white/30 font-black">RPM</div>
            <div className="relative w-[220px] h-[120px] flex items-end justify-center">
              <svg viewBox="0 0 240 130" className="absolute top-0 left-0 w-full h-full overflow-visible">
                <path
                  d={`M 15 120 A ${arcR} ${arcR} 0 0 1 225 120`}
                  fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="10" strokeLinecap="round"
                />
                <path
                  d={`M 15 120 A ${arcR} ${arcR} 0 0 1 225 120`}
                  fill="none"
                  stroke={rpm > 11500 ? '#FF2D2D' : '#00A8FF'}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${arcCircumference}`}
                  strokeDashoffset={arcCircumference - (arcCircumference * rpmPercent) / 100}
                  className="transition-all duration-75"
                  style={{ filter: `drop-shadow(0 0 4px ${rpm > 11500 ? '#FF2D2D' : '#00A8FF'})` }}
                />
              </svg>
              <div className="relative z-10 text-3xl font-mono font-black text-white mb-1">
                {rpm.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        {/* Status row */}
        <div className="flex gap-4">
          {[
            {
              label: 'DRS',
              value: drs ? 'ACTIVE' : 'INACTIVE',
              color: drs ? '#00A8FF' : undefined,
              glow: drs ? '0 0 12px rgba(0,168,255,0.5)' : undefined,
            },
            {
              label: 'TIRE',
              value: driver.tire,
              color: driver.tire === 'SOFT' ? '#FF2D2D' : driver.tire === 'MEDIUM' ? '#FFD700' : '#FFFFFF',
            },
            {
              label: 'LAST LAP',
              value: driver.lastLapTime,
              mono: true,
            },
          ].map(item => (
            <div key={item.label} className="bg-card border border-border rounded px-5 py-3 flex flex-col items-center gap-1 min-w-[100px]">
              <span className="text-[9px] text-white/30 tracking-[0.3em] font-black">{item.label}</span>
              <span
                className={`font-black tracking-wider ${item.mono ? 'font-mono text-lg' : 'text-lg'}`}
                style={{ color: item.color ?? 'rgba(255,255,255,0.5)', textShadow: item.glow }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Fuel bar */}
        <div className="w-full max-w-sm">
          <div className="flex justify-between text-[9px] text-white/30 tracking-[0.3em] font-black mb-2">
            <span>FUEL LOAD</span>
            <span>{fuel.toFixed(1)}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${fuel}%`,
                backgroundColor: fuel < 20 ? '#FF2D2D' : '#00A8FF',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
