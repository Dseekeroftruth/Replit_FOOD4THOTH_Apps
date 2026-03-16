import { Feather } from '@expo/vector-icons';
import React, { useCallback, useRef } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Colors from '@/constants/colors';

interface Props {
  onDirection: (dx: number, dy: number) => void;
  onRelease: () => void;
  size?: number;
}

export function DPad({ onDirection, onRelease, size = 120 }: Props) {
  const buttonSize = size / 3;
  const iconSize = 16;

  const press = useCallback((dx: number, dy: number) => {
    onDirection(dx, dy);
  }, [onDirection]);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      {/* Up-left */}
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(-1, -1)} onRelease={onRelease} icon="arrow-up-left" />
      {/* Up */}
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(0, -1)} onRelease={onRelease} icon="arrow-up" />
      {/* Up-right */}
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(1, -1)} onRelease={onRelease} icon="arrow-up-right" />
      {/* Left */}
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(-1, 0)} onRelease={onRelease} icon="arrow-left" />
      {/* Center */}
      <View style={[styles.center, { width: buttonSize, height: buttonSize }]} />
      {/* Right */}
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(1, 0)} onRelease={onRelease} icon="arrow-right" />
      {/* Down-left */}
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(-1, 1)} onRelease={onRelease} icon="arrow-down-left" />
      {/* Down */}
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(0, 1)} onRelease={onRelease} icon="arrow-down" />
      {/* Down-right */}
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(1, 1)} onRelease={onRelease} icon="arrow-down-right" />
    </View>
  );
}

function DPadButton({ size, iconSize, onPress, onRelease, icon }: {
  size: number; iconSize: number; onPress: () => void; onRelease: () => void; icon: any;
}) {
  return (
    <TouchableOpacity
      style={[styles.btn, { width: size, height: size }]}
      onPressIn={onPress}
      onPressOut={onRelease}
      activeOpacity={0.7}
    >
      <Feather name={icon} size={iconSize} color={Colors.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  center: {
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
});
