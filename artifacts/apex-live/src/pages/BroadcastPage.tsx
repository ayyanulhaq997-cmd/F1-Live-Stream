import React from 'react';
import { useRaceSimulation } from '../hooks/useRaceSimulation';
import { Header } from '../components/Header';
import { Standings } from '../components/Standings';
import { TrackMap } from '../components/TrackMap';
import { Telemetry } from '../components/Telemetry';
import { Ticker } from '../components/Ticker';
import { EventOverlay } from '../components/EventOverlay';

export default function BroadcastPage() {
  const {
    drivers,
    selectedDriverId,
    setSelectedDriverId,
    activeEvent,
    tickerMessages,
    raceTimeSeconds,
    lap,
    totalLaps,
    triggerFastestLap,
    triggerPitStop,
    triggerOvertake,
    triggerSafetyCar
  } = useRaceSimulation();

  const selectedDriver = drivers.find(d => d.id === selectedDriverId);

  return (
    <div className="h-screen w-screen overflow-hidden bg-background text-foreground flex flex-col font-sans select-none relative">
      <Header lap={lap} totalLaps={totalLaps} timeSeconds={raceTimeSeconds} />
      
      <div className="flex-1 flex min-h-0 overflow-hidden">
        <Standings 
          drivers={drivers} 
          selectedDriverId={selectedDriverId} 
          onSelectDriver={setSelectedDriverId} 
        />
        
        <TrackMap 
          onTriggerOvertake={triggerOvertake}
          onTriggerPitStop={triggerPitStop}
          onTriggerFastestLap={triggerFastestLap}
        />
        
        <Telemetry driver={selectedDriver} />
      </div>

      <Ticker messages={tickerMessages} />

      {/* Fullscreen Overlay sits on top of everything */}
      <EventOverlay event={activeEvent} drivers={drivers} />
    </div>
  );
}
