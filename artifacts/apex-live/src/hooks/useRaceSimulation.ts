import { useState, useEffect, useCallback } from 'react';

export type Driver = {
  id: string;
  name: string;
  team: string;
  color: string;
  position: number;
  gap: string;
  tire: 'SOFT' | 'MEDIUM' | 'HARD';
  lastLapTime: string;
  isFastestLap?: boolean;
};

export type RaceEvent = {
  id: string;
  type: 'FASTEST_LAP' | 'PIT_STOP' | 'OVERTAKE' | 'SAFETY_CAR';
  driverId?: string;
  driver2Id?: string;
  text?: string;
};

const INITIAL_DRIVERS: Driver[] = [
  { id: 'ver', name: 'VERSTAPPEN', team: 'RBR', color: '#0600EF', position: 1, gap: 'LEADER', tire: 'MEDIUM', lastLapTime: '1:14.321' },
  { id: 'ham', name: 'HAMILTON', team: 'MER', color: '#00D2BE', position: 2, gap: '+2.431', tire: 'HARD', lastLapTime: '1:14.502' },
  { id: 'lec', name: 'LECLERC', team: 'FER', color: '#DC0000', position: 3, gap: '+4.102', tire: 'HARD', lastLapTime: '1:14.810' },
  { id: 'nor', name: 'NORRIS', team: 'MCL', color: '#FF8000', position: 4, gap: '+5.882', tire: 'MEDIUM', lastLapTime: '1:14.432' },
  { id: 'sai', name: 'SAINZ', team: 'FER', color: '#DC0000', position: 5, gap: '+7.301', tire: 'HARD', lastLapTime: '1:15.101' },
  { id: 'rus', name: 'RUSSELL', team: 'MER', color: '#00D2BE', position: 6, gap: '+9.110', tire: 'HARD', lastLapTime: '1:15.220' },
  { id: 'pia', name: 'PIASTRI', team: 'MCL', color: '#FF8000', position: 7, gap: '+11.543', tire: 'MEDIUM', lastLapTime: '1:14.909' },
  { id: 'alo', name: 'ALONSO', team: 'AST', color: '#006F62', position: 8, gap: '+14.221', tire: 'SOFT', lastLapTime: '1:14.112' },
  { id: 'per', name: 'PEREZ', team: 'RBR', color: '#0600EF', position: 9, gap: '+15.809', tire: 'MEDIUM', lastLapTime: '1:15.441' },
  { id: 'alb', name: 'ALBON', team: 'WIL', color: '#005AFF', position: 10, gap: '+18.441', tire: 'HARD', lastLapTime: '1:16.002' },
];

const TICKER_MESSAGES = [
  "RAIN EXPECTED IN 10 MINUTES",
  "DRS DETECTION ZONE ACTIVE",
  "TRACK TEMPERATURE 32°C",
  "WIND SPEED 12 KM/H FROM SOUTH",
];

export function useRaceSimulation() {
  const [drivers, setDrivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [selectedDriverId, setSelectedDriverId] = useState<string>('ver');
  const [activeEvent, setActiveEvent] = useState<RaceEvent | null>(null);
  const [tickerMessages, setTickerMessages] = useState<string[]>(TICKER_MESSAGES);
  
  // Basic timer states
  const [raceTimeSeconds, setRaceTimeSeconds] = useState(5565); // 01:32:45
  const [lap, setLap] = useState(42);

  // Time ticker
  useEffect(() => {
    const t = setInterval(() => {
      setRaceTimeSeconds(s => s + 1);
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const addTickerMessage = useCallback((msg: string) => {
    setTickerMessages(prev => [msg, ...prev].slice(0, 10));
  }, []);

  const triggerFastestLap = useCallback(() => {
    const targetDriver = drivers[Math.floor(Math.random() * 5)]; // One of the top 5
    const lapTime = `1:1${Math.floor(Math.random() * 4)}.${Math.floor(Math.random() * 900 + 100)}`;
    
    setDrivers(prev => prev.map(d => ({
      ...d,
      isFastestLap: d.id === targetDriver.id,
      lastLapTime: d.id === targetDriver.id ? lapTime : d.lastLapTime
    })));

    setActiveEvent({
      id: Date.now().toString(),
      type: 'FASTEST_LAP',
      driverId: targetDriver.id,
      text: lapTime
    });
    addTickerMessage(`${targetDriver.name} SETS FASTEST LAP - ${lapTime}`);
  }, [drivers, addTickerMessage]);

  const triggerPitStop = useCallback(() => {
    const targetDriver = drivers[Math.floor(Math.random() * drivers.length)];
    
    setActiveEvent({
      id: Date.now().toString(),
      type: 'PIT_STOP',
      driverId: targetDriver.id,
    });
    addTickerMessage(`${targetDriver.name} ENTERING PIT LANE`);
  }, [drivers, addTickerMessage]);

  const triggerOvertake = useCallback(() => {
    // Swap two random adjacent drivers (but favor front)
    const idx = Math.floor(Math.random() * 4) + 1; // 1 to 4
    const d1 = drivers[idx];
    const d2 = drivers[idx - 1]; // d1 overtakes d2

    setDrivers(prev => {
      const next = [...prev];
      next[idx] = { ...d2, position: d2.position + 1 };
      next[idx - 1] = { ...d1, position: d1.position - 1 };
      
      // Fix gap formatting for the overtaken guy
      next[idx].gap = `+${(parseFloat(next[idx-1].gap.replace('+','')) + Math.random()).toFixed(3)}`;
      
      return next.sort((a, b) => a.position - b.position);
    });

    setActiveEvent({
      id: Date.now().toString(),
      type: 'OVERTAKE',
      driverId: d1.id,
      driver2Id: d2.id,
      text: `${d1.name} P${d1.position - 1}`
    });
    addTickerMessage(`${d1.name} OVERTAKES ${d2.name} FOR P${d1.position - 1}`);
  }, [drivers, addTickerMessage]);

  const triggerSafetyCar = useCallback(() => {
    setActiveEvent({
      id: Date.now().toString(),
      type: 'SAFETY_CAR',
    });
    addTickerMessage("SAFETY CAR DEPLOYED - VIRTUAL SAFETY CAR");
  }, [addTickerMessage]);

  // Auto trigger random events every 15-20s
  useEffect(() => {
    const t = setInterval(() => {
      if (activeEvent) return; // don't overlap
      const r = Math.random();
      if (r < 0.3) triggerFastestLap();
      else if (r < 0.6) triggerOvertake();
      else if (r < 0.9) triggerPitStop();
      else triggerSafetyCar();
    }, 18000);
    return () => clearInterval(t);
  }, [activeEvent, triggerFastestLap, triggerOvertake, triggerPitStop, triggerSafetyCar]);

  // Auto dismiss events
  useEffect(() => {
    if (activeEvent) {
      const t = setTimeout(() => {
        setActiveEvent(null);
      }, 4000);
      return () => clearTimeout(t);
    }
  }, [activeEvent]);

  // Occasional gap updates
  useEffect(() => {
    const t = setInterval(() => {
      setDrivers(prev => prev.map((d, i) => {
        if (i === 0) return d;
        const gapNum = parseFloat(d.gap.replace('+', ''));
        const variation = (Math.random() - 0.5) * 0.2;
        return { ...d, gap: `+${Math.max(0.1, gapNum + variation).toFixed(3)}` };
      }));
    }, 2000);
    return () => clearInterval(t);
  }, []);

  return {
    drivers,
    selectedDriverId,
    setSelectedDriverId,
    activeEvent,
    tickerMessages,
    raceTimeSeconds,
    lap,
    totalLaps: 78,
    triggerFastestLap,
    triggerPitStop,
    triggerOvertake,
    triggerSafetyCar
  };
}
