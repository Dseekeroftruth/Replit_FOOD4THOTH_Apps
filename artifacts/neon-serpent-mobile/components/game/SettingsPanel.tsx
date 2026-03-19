import React, { useState } from 'react';
import {
  View, Text, StyleSheet, Modal, Pressable, ScrollView,
} from 'react-native';
import Slider from '@react-native-community/slider';
import { useGameStore } from '../../game/gameState';
import { useSettingsStore } from '../../game/settingsStore';

export default function SettingsPanel() {
  const { isOpen, closeSettings, update,
    soundEnabled, crtIntensity, effectIntensity, textSpeed, reducedMotion } = useSettingsStore();
  const { resetGame } = useGameStore();
  const [confirmReset, setConfirmReset] = useState(false);

  const textSpeedLabel = textSpeed <= 8 ? 'FAST' : textSpeed <= 18 ? 'NORMAL' : 'SLOW';

  const handleReset = () => {
    resetGame();
    closeSettings();
    setConfirmReset(false);
  };

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={closeSettings}
    >
      <Pressable style={styles.backdrop} onPress={closeSettings}>
        <Pressable style={styles.panel} onPress={() => {}}>
          <ScrollView showsVerticalScrollIndicator={false}>

            <Text style={styles.title}>SYSTEM SETTINGS</Text>

            {/* ── Sound Engine ── */}
            <View style={styles.row}>
              <Text style={styles.label}>SOUND ENGINE</Text>
              <Pressable
                onPress={() => update({ soundEnabled: !soundEnabled })}
                style={[styles.toggleBtn, { borderColor: soundEnabled ? '#39FF14' : '#ffffff30' }]}
              >
                <Text style={[styles.toggleText, { color: soundEnabled ? '#39FF14' : '#ffffff40' }]}>
                  {soundEnabled ? 'ENABLED' : 'DISABLED'}
                </Text>
              </Pressable>
            </View>

            {/* ── CRT Intensity ── */}
            <View style={styles.sliderBlock}>
              <View style={styles.sliderHeader}>
                <Text style={styles.label}>CRT INTENSITY</Text>
                <Text style={styles.pct}>{Math.round(crtIntensity * 100)}%</Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={1}
                step={0.05}
                value={crtIntensity}
                onValueChange={(v) => update({ crtIntensity: v })}
                minimumTrackTintColor="#ffffff88"
                maximumTrackTintColor="#ffffff22"
                thumbTintColor="#ffffff"
              />
              <View style={styles.sliderLabels}>
                <Text style={styles.sliderLbl}>OFF</Text>
                <Text style={styles.sliderLbl}>MILD</Text>
                <Text style={styles.sliderLbl}>HEAVY</Text>
              </View>
            </View>

            {/* ── Psychedelic Effects ── */}
            <View style={styles.sliderBlock}>
              <View style={styles.sliderHeader}>
                <Text style={styles.label}>PSYCHEDELIC EFFECTS</Text>
                <Text style={styles.pct}>{Math.round(effectIntensity * 100)}%</Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={1}
                step={0.05}
                value={effectIntensity}
                onValueChange={(v) => update({ effectIntensity: v })}
                minimumTrackTintColor="#FF00FF"
                maximumTrackTintColor="#ffffff22"
                thumbTintColor="#FF00FF"
              />
              <View style={styles.sliderLabels}>
                <Text style={styles.sliderLbl}>CALM</Text>
                <Text style={styles.sliderLbl}>MODERATE</Text>
                <Text style={styles.sliderLbl}>FULL CHAOS</Text>
              </View>
            </View>

            {/* ── Text Speed ── */}
            <View style={styles.sliderBlock}>
              <View style={styles.sliderHeader}>
                <Text style={styles.label}>TEXT SPEED</Text>
                <Text style={styles.pct}>{textSpeedLabel}</Text>
              </View>
              <Slider
                style={styles.slider}
                minimumValue={4}
                maximumValue={40}
                step={2}
                value={textSpeed}
                onValueChange={(v) => update({ textSpeed: v })}
                minimumTrackTintColor="#00FFFF"
                maximumTrackTintColor="#ffffff22"
                thumbTintColor="#ffffff"
              />
              <View style={styles.sliderLabels}>
                <Text style={styles.sliderLbl}>FAST</Text>
                <Text style={styles.sliderLbl}>NORMAL</Text>
                <Text style={styles.sliderLbl}>SLOW</Text>
              </View>
            </View>

            {/* ── Reduced Motion ── */}
            <View style={styles.row}>
              <View style={{ flex: 1, marginRight: 12 }}>
                <Text style={styles.label}>REDUCED MOTION</Text>
                <Text style={styles.subLabel}>Disables animations and parallax</Text>
              </View>
              <Pressable
                onPress={() => update({ reducedMotion: !reducedMotion })}
                style={[styles.toggleBtn, { borderColor: reducedMotion ? '#00FFFF' : '#ffffff30' }]}
              >
                <Text style={[styles.toggleText, { color: reducedMotion ? '#00FFFF' : '#ffffff40' }]}>
                  {reducedMotion ? 'ON' : 'OFF'}
                </Text>
              </Pressable>
            </View>

            <View style={styles.divider} />

            {/* ── Reset ── */}
            {!confirmReset ? (
              <Pressable onPress={() => setConfirmReset(true)} style={styles.resetBtn}>
                <Text style={styles.resetText}>RESET ALL PROGRESS</Text>
              </Pressable>
            ) : (
              <View style={styles.confirmRow}>
                <Pressable onPress={() => setConfirmReset(false)} style={styles.cancelBtn}>
                  <Text style={styles.cancelText}>CANCEL</Text>
                </Pressable>
                <Pressable onPress={handleReset} style={styles.confirmBtn}>
                  <Text style={styles.confirmText}>CONFIRM RESET</Text>
                </Pressable>
              </View>
            )}

            <Text style={styles.flavor}>
              The game holds your saves automatically. Progress is never really lost — it's just wearing a different hat.
            </Text>

            <Text style={styles.version}>◈ v1.0.0 — THE NEON SERPENT SPIRAL ◈</Text>

            <Pressable onPress={closeSettings} style={styles.closeBtn}>
              <Text style={styles.closeText}>CLOSE</Text>
            </Pressable>

          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  panel: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#000000',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.25)',
    padding: 22,
    maxHeight: '90%',
  },
  title: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 20,
    color: '#FFFFFF',
    letterSpacing: 4,
    marginBottom: 22,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  label: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    letterSpacing: 1,
  },
  subLabel: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.3)',
    marginTop: 3,
  },
  toggleBtn: {
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  toggleText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    letterSpacing: 1,
  },
  sliderBlock: {
    marginBottom: 20,
  },
  sliderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  pct: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
  },
  slider: {
    width: '100%',
    height: 36,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -4,
  },
  sliderLbl: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 9,
    color: 'rgba(255,255,255,0.22)',
    letterSpacing: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginBottom: 18,
  },
  resetBtn: {
    borderWidth: 1.5,
    borderColor: 'rgba(255,50,50,0.45)',
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 14,
  },
  resetText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: 'rgba(255,80,80,0.7)',
    letterSpacing: 1.5,
  },
  confirmRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 14,
  },
  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 12,
    alignItems: 'center',
  },
  cancelText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 11,
    color: 'rgba(255,255,255,0.4)',
    letterSpacing: 1,
  },
  confirmBtn: {
    flex: 1,
    backgroundColor: '#7f1d1d',
    borderWidth: 1,
    borderColor: '#ef4444',
    paddingVertical: 12,
    alignItems: 'center',
  },
  confirmText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 11,
    color: '#f87171',
    letterSpacing: 1,
  },
  flavor: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.15)',
    textAlign: 'center',
    fontStyle: 'italic',
    lineHeight: 16,
    marginBottom: 10,
  },
  version: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.07)',
    textAlign: 'center',
    letterSpacing: 1,
    marginBottom: 18,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 22,
    paddingVertical: 8,
  },
  closeText: {
    fontFamily: 'SpaceMono_400Regular',
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: 1.5,
  },
});
