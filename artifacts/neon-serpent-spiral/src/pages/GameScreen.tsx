import React from 'react';
import { useGameStore } from '../game/gameState';
import { ZoneBackground } from '../components/game/ZoneBackground';
import { HotspotLayer } from '../components/game/HotspotLayer';
import { StatusBar } from '../components/game/StatusBar';
import { NavigationPanel } from '../components/game/NavigationPanel';
import { InventoryPanel } from '../components/game/InventoryPanel';
import { DialogueBox } from '../components/game/DialogueBox';
import { NarratorBox } from '../components/game/NarratorBox';
import { MapPanel } from '../components/game/MapPanel';
import { SettingsPanel } from '../components/game/SettingsPanel';
import { ScanlineOverlay } from '../effects/ScanlineOverlay';

// Minigames
import { RhythmRitual } from '../minigames/RhythmRitual';
import { PixelTarot } from '../minigames/PixelTarot';
import { FrequencyDial } from '../minigames/FrequencyDial';
import { AlienMarimba } from '../minigames/AlienMarimba';
import { VendingMachineGamble } from '../minigames/VendingMachineGamble';

export const GameScreen = () => {
  const activeMinigame = useGameStore(s => s.activeMinigame);

  return (
    <div
      className="relative w-full bg-black overflow-hidden selection:bg-transparent"
      style={{ height: '100dvh', minHeight: '-webkit-fill-available' }}
    >
      {/* Background & World */}
      <ZoneBackground />
      <HotspotLayer />

      {/* UI Overlays */}
      <ScanlineOverlay />
      <StatusBar />
      <MapPanel />
      <NavigationPanel />
      <InventoryPanel />
      <SettingsPanel />
      <DialogueBox />
      <NarratorBox />

      {/* Minigames Overlay */}
      {activeMinigame === 'RhythmRitual' && <RhythmRitual />}
      {activeMinigame === 'PixelTarot' && <PixelTarot />}
      {activeMinigame === 'FrequencyDial' && <FrequencyDial />}
      {activeMinigame === 'AlienMarimba' && <AlienMarimba />}
      {activeMinigame === 'VendingMachineGamble' && <VendingMachineGamble />}
    </div>
  );
};
