import React, { useEffect, useRef, useState } from 'react';
import { Driver } from '../hooks/useRaceSimulation';

export function Telemetry({ driver }: { driver?: Driver }) {
  const [speed, setSpeed] = useState(240);
  const [rpm, setRpm] = useState(10500);
  const [drs, setDrs] = useState(false);
  const [fuel, setFuel] = useState(65.4);

  const speedRef = useRef(speed);
  const rpmRef = useRef(rpm);
  const targetSpeedRef = useRef(240);

  // Animate Speed and RPM
  useEffect(() => {
    let animationFrame: number;
    let lastTime = performance.now();

    const updateTelemetry = (time: number) => {
      const dt = time - lastTime;
      lastTime = time;

      // Every 1.5s, pick a new target speed
      if (Math.random() < 0.01) {
        targetSpeedRef.current = 180 + Math.random() * 162; // 180 to 342
      }

      // Move speed towards target
      const diff = targetSpeedRef.current - speedRef.current;
      speedRef.current += diff * (dt / 500); // ease towards it
      setSpeed(Math.round(speedRef.current));

      // RPM correlates somewhat with speed but jumps around more
      const baseRpm = 8000 + (speedRef.current / 350) * 4400;
      const noise = (Math.random() - 0.5) * 400;
      rpmRef.current += (baseRpm + noise - rpmRef.current) * (dt / 200);
      setRpm(Math.round(rpmRef.current));

      animationFrame = requestAnimationFrame(updateTelemetry);
    };

    animationFrame = requestAnimationFrame(updateTelemetry);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  // Toggle DRS randomly
  useEffect(() => {
    const t = setInterval(() => {
      setDrs(Math.random() > 0.6);
    }, 4000);
    return () => clearInterval(t);
  }, []);

  // Drain fuel slowly
  useEffect(() => {
    const t = setInterval(() => {
      setFuel(f => Math.max(0, f - 0.01));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  if (!driver) return <div className="w-[300px] bg-card border-l border-border h-full" />;

  const rpmPercent = Math.min(100, Math.max(0, ((rpm - 8000) / 4400) * 100));
  const rpmStrokeOffset = 283 - (283 * rpmPercent) / 100; // 283 is approx circumference of r=45

  const getTireColor = (compound: string) => {
    if (compound === 'SOFT') return 'text-racing-red border-racing-red shadow-[0_0_8px_var(--color-racing-red)]';
    if (compound === 'MEDIUM') return 'text-warning-yellow border-warning-yellow shadow-[0_0_8px_var(--color-warning-yellow)]';
    return 'text-white border-white shadow-[0_0_8px_rgba(255,255,255,0.8)]';
  };

  return (
    <div className="w-[300px] bg-card border-l border-border h-full flex flex-col p-6 shrink-0 relative z-10">
      <div className="mb-8">
        <div className="text-4xl font-black tracking-tighter mb-1" style={{ color: driver.color }}>
          {driver.name}
        </div>
        <div className="flex justify-between items-center text-white/50 text-sm tracking-widest uppercase">
          <span>{driver.team}</span>
          <span className="font-mono bg-white/10 px-2 py-0.5 rounded text-white font-bold">{driver.id.toUpperCase()}</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-8">
        {/* Speed */}
        <div className="flex flex-col items-center">
          <div className="text-xs text-white/40 tracking-widest mb-1">SPEED</div>
          <div className="flex items-end gap-2">
            <span className="text-7xl font-mono font-black tracking-tighter leading-none">{speed}</span>
            <span className="text-xl text-white/50 font-bold mb-2">KM/H</span>
          </div>
        </div>

        {/* RPM Gauge */}
        <div className="flex flex-col items-center relative">
          <div className="text-xs text-white/40 tracking-widest mb-2">RPM</div>
          <div className="relative w-32 h-20 overflow-hidden flex justify-center">
            <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
              {/* Background Arc */}
              <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" strokeLinecap="round" />
              {/* Foreground Arc */}
              <path 
                d="M 10 50 A 40 40 0 0 1 90 50" 
                fill="none" 
                stroke="var(--color-electric-blue)" 
                strokeWidth="8" 
                strokeLinecap="round"
                strokeDasharray="125.6" /* Pi * r = 3.14 * 40 = 125.6 */
                strokeDashoffset={125.6 - (125.6 * rpmPercent) / 100}
                className="transition-all duration-75"
              />
            </svg>
            <div className="absolute bottom-0 text-2xl font-mono font-bold">{rpm}</div>
          </div>
        </div>

        {/* DRS & Tire */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-background border border-border p-3 rounded flex flex-col items-center justify-center">
            <span className="text-[10px] text-white/40 tracking-widest mb-1">DRS</span>
            <span className={`font-bold tracking-widest text-sm ${drs ? 'text-electric-blue' : 'text-white/20'}`}>
              {drs ? 'ACTIVE' : 'INACTIVE'}
            </span>
          </div>
          <div className="bg-background border border-border p-3 rounded flex flex-col items-center justify-center">
            <span className="text-[10px] text-white/40 tracking-widest mb-1">TIRE</span>
            <div className={`border-2 rounded-full w-6 h-6 flex items-center justify-center text-[10px] font-bold ${getTireColor(driver.tire)}`}>
              {driver.tire.charAt(0)}
            </div>
          </div>
        </div>

        {/* Fuel & Last Lap */}
        <div className="mt-auto space-y-4">
          <div>
            <div className="flex justify-between text-[10px] text-white/40 tracking-widest mb-2">
              <span>FUEL</span>
              <span>{fuel.toFixed(1)}%</span>
            </div>
            <div className="h-1.5 w-full bg-background rounded-full overflow-hidden">
              <div className="h-full bg-electric-blue transition-all duration-1000" style={{ width: `${fuel}%` }} />
            </div>
          </div>
          <div className="bg-background border border-border p-3 rounded flex justify-between items-center">
            <span className="text-xs text-white/40 tracking-widest">LAST LAP</span>
            <span className="font-mono font-bold tracking-widest text-lg">{driver.lastLapTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
