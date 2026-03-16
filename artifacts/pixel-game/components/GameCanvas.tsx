import React from 'react';
import { Image, ImageBackground, StyleSheet, View } from 'react-native';
import type { GameState } from '@/hooks/useGameEngine';
import type { SkinId } from '@/constants/theme';

// Kid skin assets
const KID_ASSETS = {
  bg: require('../assets/game/kid/images/background.png'),
  player: require('../assets/game/kid/images/player.png'),
  enemy: require('../assets/game/kid/images/enemy.png'),
  gem: require('../assets/game/kid/images/gem.png'),
  speed: require('../assets/game/kid/images/powerup_speed.png'),
  invincible: require('../assets/game/kid/images/powerup_invincible.png'),
  multiplier: require('../assets/game/kid/images/powerup_multiplier.png'),
};

// Wizard skin assets
const WIZ_ASSETS = {
  bg: require('../assets/game/wizard/images/2background.png'),
  player: require('../assets/game/wizard/images/player3.png'),
  enemy: require('../assets/game/wizard/images/enemy6.png'),
  gem: require('../assets/game/wizard/images/gem3.png'),
  speed: require('../assets/game/wizard/images/powerup_speed5.png'),
  invincible: require('../assets/game/wizard/images/powerup_invincible3.png'),
  multiplier: require('../assets/game/wizard/images/powerup_multiplier4.png'),
};

// Bit skin colors (still geometric)
const BIT = { player: '#10b981', enemy: '#ef4444', gem: '#22d3ee', bg: '#0a0e1a', speed: '#f59e0b', invincible: '#a855f7', multiplier: '#3b82f6' };

interface Props {
  state: GameState;
  skin: SkinId;
  width: number;
  height: number;
}

export function GameCanvas({ state, skin, width, height }: Props) {
  const { player, gems, enemies, powerUps } = state;
  const isFlash = player.invincible && Math.floor(Date.now() / 120) % 2 === 0;

  if (skin === 'kid') {
    return (
      <ImageBackground source={KID_ASSETS.bg} style={[styles.canvas, { width, height }]} resizeMode="cover">
        {gems.map((g, i) => (
          <Image key={`gem-${i}`} source={KID_ASSETS.gem} style={{ position: 'absolute', left: g.x, top: g.y, width: g.size, height: g.size }} resizeMode="contain" />
        ))}
        {powerUps.map((pu, i) => {
          const src = pu.type === 'speed' ? KID_ASSETS.speed : pu.type === 'invincible' ? KID_ASSETS.invincible : KID_ASSETS.multiplier;
          return (
            <Image key={`pu-${i}`} source={src} style={{ position: 'absolute', left: pu.x, top: pu.y, width: pu.size, height: pu.size }} resizeMode="contain" />
          );
        })}
        {enemies.map((e, i) => (
          <Image key={`en-${i}`} source={KID_ASSETS.enemy} style={{ position: 'absolute', left: e.x, top: e.y, width: e.size, height: e.size }} resizeMode="contain" />
        ))}
        {player.invincible && (
          <View style={{
            position: 'absolute', left: player.x - 8, top: player.y - 8,
            width: player.size + 16, height: player.size + 16,
            backgroundColor: '#a855f730', borderRadius: 8,
          }} />
        )}
        <Image
          source={KID_ASSETS.player}
          style={{
            position: 'absolute', left: player.x, top: player.y,
            width: player.size, height: player.size,
            opacity: isFlash ? 0.4 : 1,
          }}
          resizeMode="contain"
        />
      </ImageBackground>
    );
  }

  if (skin === 'wizard') {
    return (
      <ImageBackground source={WIZ_ASSETS.bg} style={[styles.canvas, { width, height }]} resizeMode="cover">
        {gems.map((g, i) => (
          <Image key={`gem-${i}`} source={WIZ_ASSETS.gem} style={{ position: 'absolute', left: g.x, top: g.y, width: g.size, height: g.size }} resizeMode="contain" />
        ))}
        {powerUps.map((pu, i) => {
          const src = pu.type === 'speed' ? WIZ_ASSETS.speed : pu.type === 'invincible' ? WIZ_ASSETS.invincible : WIZ_ASSETS.multiplier;
          return (
            <Image key={`pu-${i}`} source={src} style={{ position: 'absolute', left: pu.x, top: pu.y, width: pu.size, height: pu.size }} resizeMode="contain" />
          );
        })}
        {enemies.map((e, i) => (
          <Image key={`en-${i}`} source={WIZ_ASSETS.enemy} style={{ position: 'absolute', left: e.x, top: e.y, width: e.size, height: e.size }} resizeMode="contain" />
        ))}
        {player.invincible && (
          <View style={{
            position: 'absolute', left: player.x - 8, top: player.y - 8,
            width: player.size + 16, height: player.size + 16,
            backgroundColor: '#a855f730', borderRadius: 8,
          }} />
        )}
        <Image
          source={WIZ_ASSETS.player}
          style={{
            position: 'absolute', left: player.x, top: player.y,
            width: player.size, height: player.size,
            opacity: isFlash ? 0.4 : 1,
          }}
          resizeMode="contain"
        />
      </ImageBackground>
    );
  }

  // Bit skin — geometric shapes
  return (
    <View style={[styles.canvas, { width, height, backgroundColor: BIT.bg }]}>
      {gems.map((g, i) => (
        <View key={`gem-${i}`} style={{ position: 'absolute', left: g.x, top: g.y, width: g.size, height: g.size, backgroundColor: BIT.gem }} />
      ))}
      {powerUps.map((pu, i) => {
        const c = pu.type === 'speed' ? BIT.speed : pu.type === 'invincible' ? BIT.invincible : BIT.multiplier;
        return (
          <View key={`pu-${i}`} style={{ position: 'absolute', left: pu.x, top: pu.y, width: pu.size, height: pu.size, backgroundColor: c, borderRadius: pu.size / 2 }} />
        );
      })}
      {enemies.map((e, i) => (
        <View key={`en-${i}`} style={{ position: 'absolute', left: e.x, top: e.y, width: e.size, height: e.size, backgroundColor: BIT.enemy, borderRadius: 2 }} />
      ))}
      {player.invincible && (
        <View style={{ position: 'absolute', left: player.x - 6, top: player.y - 6, width: player.size + 12, height: player.size + 12, backgroundColor: BIT.invincible + '44' }} />
      )}
      <View style={{
        position: 'absolute', left: player.x, top: player.y, width: player.size, height: player.size,
        backgroundColor: BIT.player, opacity: isFlash ? 0.4 : 1,
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: { overflow: 'hidden' },
});
