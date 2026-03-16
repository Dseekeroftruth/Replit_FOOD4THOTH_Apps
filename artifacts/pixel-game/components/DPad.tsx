import { Feather } from '@expo/vector-icons';
import React, { useCallback } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import Colors from '@/constants/colors';

interface Props {
  onDirection: (dx: number, dy: number) => void;
  onRelease: () => void;
  size?: number;
  disabled?: boolean;
}

export function DPad({ onDirection, onRelease, size = 120, disabled = false }: Props) {
  const buttonSize = size / 3;
  const iconSize = 16;

  const press = useCallback((dx: number, dy: number) => {
    if (!disabled) onDirection(dx, dy);
  }, [onDirection, disabled]);

  return (
    <View style={[styles.container, { width: size, height: size }, disabled && styles.disabled]}>
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(-1, -1)} onRelease={onRelease} icon="arrow-up-left" />
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(0, -1)} onRelease={onRelease} icon="arrow-up" />
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(1, -1)} onRelease={onRelease} icon="arrow-up-right" />
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(-1, 0)} onRelease={onRelease} icon="arrow-left" />
      <View style={[styles.center, { width: buttonSize, height: buttonSize }]} />
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(1, 0)} onRelease={onRelease} icon="arrow-right" />
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(-1, 1)} onRelease={onRelease} icon="arrow-down-left" />
      <DPadButton size={buttonSize} iconSize={iconSize} onPress={() => press(0, 1)} onRelease={onRelease} icon="arrow-down" />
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
  disabled: {
    opacity: 0.4,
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
