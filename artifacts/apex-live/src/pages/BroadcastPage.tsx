import React, { useState } from 'react';
import { useRaceSimulation } from '../hooks/useRaceSimulation';
import { Header, DirectorMode } from '../components/Header';
import { Standings } from '../components/Standings';
import { TrackMap } from '../components/TrackMap';
import { Telemetry } from '../components/Telemetry';
import { Ticker } from '../components/Ticker';
import { EventOverlay } from '../components/EventOverlay';
import { DataBindingPanel } from '../components/DataBindingPanel';
import { DriverFocusView } from '../components/DriverFocusView';
import { StatsView } from '../components/StatsView';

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
    raceData,
    triggerFastestLap,
    triggerPitStop,
    triggerOvertake,
    triggerSafetyCar,
  } = useRaceSimulation();

  const [directorMode, setDirectorMode]         = useState<DirectorMode>('race');
  const [dataBindingVisible, setDataBindingVisible] = useState(false);

  const selectedDriver = drivers.find(d => d.id === selectedDriverId);

  return (
    <div className="h-screen w-screen overflow-hidden bg-background text-foreground flex flex-col font-sans select-none relative">

      <Header
        lap={lap}
        totalLaps={totalLaps}
        timeSeconds={raceTimeSeconds}
        directorMode={directorMode}
        onDirectorModeChange={setDirectorMode}
        dataBindingVisible={dataBindingVisible}
        onToggleDataBinding={() => setDataBindingVisible(v => !v)}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">

        <Standings
          drivers={drivers}
          selectedDriverId={selectedDriverId}
          onSelectDriver={setSelectedDriverId}
        />

        {/* ── Centre column — switches with Director Mode ── */}
        {directorMode === 'race' && (
          <TrackMap
            onTriggerOvertake={triggerOvertake}
            onTriggerPitStop={triggerPitStop}
            onTriggerFastestLap={triggerFastestLap}
            onTriggerSafetyCar={triggerSafetyCar}
          />
        )}

        {directorMode === 'driver' && (
          <DriverFocusView driver={selectedDriver} />
        )}

        {directorMode === 'stats' && (
          <StatsView
            drivers={drivers}
            lap={lap}
            totalLaps={totalLaps}
          />
        )}

        <Telemetry driver={selectedDriver} />
      </div>

      <Ticker messages={tickerMessages} />

      {/* Full-screen event overlay */}
      <EventOverlay event={activeEvent} drivers={drivers} />

      {/* Floating data binding panel */}
      <DataBindingPanel raceData={raceData} visible={dataBindingVisible} />

    </div>
  );
}
