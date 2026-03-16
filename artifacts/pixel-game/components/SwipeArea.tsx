import React, { useRef } from 'react';
import { PanResponder, StyleSheet, View } from 'react-native';

interface Props {
  onSwipe: (dx: number, dy: number) => void;
  onTap: (x: number, y: number) => void;
  children: React.ReactNode;
  style?: any;
}

export function SwipeArea({ onSwipe, onTap, children, style }: Props) {
  const startRef = useRef({ x: 0, y: 0, time: 0 });
  const isSwiping = useRef(false);

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,

    onPanResponderGrant: (evt) => {
      startRef.current = {
        x: evt.nativeEvent.locationX,
        y: evt.nativeEvent.locationY,
        time: Date.now(),
      };
      isSwiping.current = false;
    },

    onPanResponderMove: (evt, gs) => {
      const dist = Math.hypot(gs.dx, gs.dy);
      if (dist > 12) {
        isSwiping.current = true;
        const len = Math.hypot(gs.vx, gs.vy);
        if (len > 0) {
          // Quantize to 8 directions
          const angle = Math.atan2(gs.dy, gs.dx);
          const snap = Math.round(angle / (Math.PI / 4)) * (Math.PI / 4);
          const nx = Math.cos(snap);
          const ny = Math.sin(snap);
          onSwipe(nx, ny);
        }
      }
    },

    onPanResponderRelease: (evt, gs) => {
      const duration = Date.now() - startRef.current.time;
      const dist = Math.hypot(gs.dx, gs.dy);
      if (!isSwiping.current && dist < 10 && duration < 300) {
        onTap(evt.nativeEvent.locationX, evt.nativeEvent.locationY);
      }
    },
  });

  return (
    <View style={[styles.container, style]} {...panResponder.panHandlers}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
