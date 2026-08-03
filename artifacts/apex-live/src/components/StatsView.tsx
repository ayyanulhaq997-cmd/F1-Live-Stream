import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Driver } from '../hooks/useRaceSimulation';

interface StatsViewProps {
  drivers: Driver[];
  lap: number;
  totalLaps: number;
}

export function StatsView({ drivers, lap, totalLaps }: StatsViewProps) {
  const chartData = drivers.map(d => ({
    name: d.name.slice(0, 3),
    gap: d.position === 1 ? 0 : parseFloat(d.gap.replace('+', '')),
    color: d.color,
  }));

  const lapsRemaining = totalLaps - lap;
  const progress = (lap / totalLaps) * 100;

  return (
    <div className="flex-1 flex flex-col bg-background p-6 overflow-auto relative" data-testid="stats-view">
      {/* Grid bg */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-6 max-w-2xl mx-auto w-full">
        <div className="text-[9px] tracking-[0.5em] text-white/25 font-black">DIRECTOR MODE — RACE STATISTICS</div>

        {/* Race progress */}
        <div>
          <div className="flex justify-between text-[10px] text-white/40 tracking-[0.3em] font-bold mb-2">
            <span>RACE PROGRESS — LAP {lap} OF {totalLaps}</span>
            <span>{lapsRemaining} LAPS REMAINING</span>
          </div>
          <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-racing-red rounded-full transition-all duration-1000"
              style={{ width: `${progress}%`, boxShadow: '0 0 8px rgba(255,45,45,0.6)' }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <div className="text-[9px] text-white/20 font-mono">FORMATION LAP</div>
            <div className="text-[9px] text-white/20 font-mono">CHEQUERED FLAG</div>
          </div>
        </div>

        {/* Gap chart */}
        <div>
          <div className="text-[10px] text-white/30 tracking-[0.3em] font-bold mb-3">GAP TO LEADER (SECONDS)</div>
          <div className="h-44 bg-card/50 rounded border border-border/50 p-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
                <XAxis
                  dataKey="name"
                  tick={{ fill: 'rgba(255,255,255,0.35)', fontSize: 9, fontWeight: 700, fontFamily: 'monospace' }}
                  axisLine={false} tickLine={false}
                />
                <YAxis
                  tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 8 }}
                  axisLine={false} tickLine={false}
                />
                <Tooltip
                  contentStyle={{ background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4, fontSize: 11 }}
                  labelStyle={{ color: 'white', fontWeight: 700, letterSpacing: '0.1em' }}
                  itemStyle={{ color: '#00A8FF' }}
                  formatter={(v: number) => [`+${v.toFixed(3)}s`, 'Gap']}
                />
                <Bar dataKey="gap" radius={[2, 2, 0, 0]} maxBarSize={28}>
                  {chartData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} opacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Lap times table */}
        <div>
          <div className="text-[10px] text-white/30 tracking-[0.3em] font-bold mb-2">LAST LAP TIMES</div>
          <div className="bg-card/50 rounded border border-border/50 overflow-hidden">
            {drivers.map((d, i) => (
              <div
                key={d.id}
                className="flex items-center gap-3 px-4 py-2.5 border-b border-white/5 last:border-0 hover:bg-white/3 transition-colors"
              >
                <div className="w-5 text-white/30 font-mono text-xs font-bold text-center">{d.position}</div>
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                <div className="flex-1 text-sm font-bold tracking-wider text-white/75">{d.name}</div>
                <div className="font-mono text-sm text-white font-bold tracking-widest">{d.lastLapTime}</div>
                {d.isFastestLap && (
                  <div
                    className="text-[9px] font-bold px-1.5 py-0.5 tracking-[0.2em] border"
                    style={{ color: '#00FF85', borderColor: '#00FF85', boxShadow: '0 0 6px rgba(0,255,133,0.3)' }}
                  >
                    FL
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
