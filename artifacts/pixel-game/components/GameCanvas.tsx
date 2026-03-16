import React from 'react';
import { View, StyleSheet } from 'react-native';
import type { GameState } from '@/hooks/useGameEngine';
import type { SkinId } from '@/constants/theme';

const BIT_COLORS = { player: '#10b981', enemy: '#ef4444', gem: '#22d3ee', bg: '#0a0e1a', speed: '#f59e0b', invincible: '#a855f7', multiplier: '#3b82f6' };
const KID_COLORS = { player: '#fbbf24', enemy: '#f97316', gem: '#34d399', bg: '#1a0a2e', speed: '#f59e0b', invincible: '#a855f7', multiplier: '#3b82f6' };
const WIZ_COLORS = { player: '#a855f7', enemy: '#ef4444', gem: '#f59e0b', bg: '#0a0618', speed: '#06b6d4', invincible: '#34d399', multiplier: '#f97316' };

function getSkinColors(skin: SkinId) {
  if (skin === 'kid') return KID_COLORS;
  if (skin === 'wizard') return WIZ_COLORS;
  return BIT_COLORS;
}

interface Props {
  state: GameState;
  skin: SkinId;
  width: number;
  height: number;
}

export function GameCanvas({ state, skin, width, height }: Props) {
  const colors = getSkinColors(skin);
  const { player, gems, enemies, powerUps } = state;
  const isBit = skin === 'bit';
  const borderRadius = isBit ? 0 : 6;
  const isFlash = player.invincible && Math.sin(Date.now() / 80) > 0;

  return (
    <View style={[styles.canvas, { width, height, backgroundColor: colors.bg }]}>
      {gems.map((g, i) => (
        <View
          key={`gem-${i}`}
          style={{
            position: 'absolute',
            left: g.x,
            top: g.y,
            width: g.size,
            height: g.size,
            backgroundColor: colors.gem,
            borderRadius,
            opacity: 0.95,
          }}
        />
      ))}

      {powerUps.map((pu, i) => {
        const c = pu.type === 'speed' ? colors.speed : pu.type === 'invincible' ? colors.invincible : colors.multiplier;
        return (
          <View
            key={`pu-${i}`}
            style={{
              position: 'absolute',
              left: pu.x,
              top: pu.y,
              width: pu.size,
              height: pu.size,
              backgroundColor: c,
              borderRadius: pu.size / 2,
              opacity: 0.9,
            }}
          />
        );
      })}

      {enemies.map((e, i) => (
        <View
          key={`en-${i}`}
          style={{
            position: 'absolute',
            left: e.x,
            top: e.y,
            width: e.size,
            height: e.size,
            backgroundColor: colors.enemy,
            borderRadius: isBit ? 2 : 8,
          }}
        />
      ))}

      {player.invincible && (
        <View
          style={{
            position: 'absolute',
            left: player.x - 6,
            top: player.y - 6,
            width: player.size + 12,
            height: player.size + 12,
            backgroundColor: colors.invincible,
            borderRadius: isBit ? 2 : player.size / 2,
            opacity: isFlash ? 0.3 : 0.5,
          }}
        />
      )}
      <View
        style={{
          position: 'absolute',
          left: player.x,
          top: player.y,
          width: player.size,
          height: player.size,
          backgroundColor: colors.player,
          borderRadius: isBit ? 2 : 8,
          opacity: isFlash ? 0.5 : 1,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: {
    overflow: 'hidden',
  },
});
