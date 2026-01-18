import React, { useState, useRef } from "react";
import { StyleSheet, View, TextInput, Pressable, Alert, Platform } from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { Video, ResizeMode } from "expo-av";
import * as Haptics from "expo-haptics";
import Animated, { FadeIn } from "react-native-reanimated";
import Slider from "@react-native-community/slider";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useSamples } from "@/context/SamplesContext";
import { Colors, BorderRadius, Spacing, PadColors } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, "SampleDetail">;

export default function SampleDetailScreen() {
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { samples, updateSample, unassignPad, removeSample, padAssignments } = useSamples();
  const videoRef = useRef<Video>(null);

  const sample = samples.find((s) => s.id === route.params.sampleId);
  const padIndex = route.params.padIndex;

  const [name, setName] = useState(sample?.name || "");
  const [volume, setVolume] = useState(sample?.volume || 1);
  const [startTime, setStartTime] = useState(sample?.startTime || 0);
  const [endTime, setEndTime] = useState(sample?.endTime || sample?.duration || 10);
  const [isPlaying, setIsPlaying] = useState(false);

  if (!sample) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ThemedText>Sample not found</ThemedText>
      </View>
    );
  }

  const padColor = padIndex !== undefined
    ? PadColors[padIndex % PadColors.length]
    : Colors.dark.primary;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSave = async () => {
    await updateSample(sample.id, {
      name: name.trim() || sample.name,
      volume,
      startTime,
      endTime,
    });
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.goBack();
  };

  const handleUnassign = () => {
    if (padIndex === undefined) return;
    
    if (Platform.OS === "web") {
      if (confirm("Remove this sample from the pad?")) {
        unassignPad(padIndex);
        navigation.goBack();
      }
    } else {
      Alert.alert(
        "Unassign Pad",
        "Remove this sample from the pad?",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Unassign",
            onPress: () => {
              unassignPad(padIndex);
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              navigation.goBack();
            },
          },
        ]
      );
    }
  };

  const handleDelete = () => {
    if (Platform.OS === "web") {
      if (confirm(`Delete "${sample.name}"? This cannot be undone.`)) {
        removeSample(sample.id);
        navigation.goBack();
      }
    } else {
      Alert.alert(
        "Delete Sample",
        `Delete "${sample.name}"? This cannot be undone.`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => {
              removeSample(sample.id);
              navigation.goBack();
            },
          },
        ]
      );
    }
  };

  const togglePlayback = async () => {
    if (videoRef.current) {
      if (isPlaying) {
        await videoRef.current.pauseAsync();
      } else {
        await videoRef.current.playAsync();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={styles.container}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: insets.bottom + Spacing.xl,
        paddingHorizontal: Spacing.lg,
      }}
    >
      <Animated.View entering={FadeIn.duration(300)}>
        <View style={styles.previewContainer}>
          <Video
            ref={videoRef}
            source={{ uri: sample.uri }}
            style={styles.videoPreview}
            resizeMode={ResizeMode.CONTAIN}
            shouldPlay={false}
            isLooping
            volume={volume}
          />
          <Pressable style={styles.playButton} onPress={togglePlayback}>
            <Feather
              name={isPlaying ? "pause" : "play"}
              size={32}
              color="#fff"
            />
          </Pressable>
        </View>

        <View style={styles.section}>
          <ThemedText style={styles.label}>Sample Name</ThemedText>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter sample name"
            placeholderTextColor={Colors.dark.textSecondary}
            testID="input-sample-name"
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sliderHeader}>
            <ThemedText style={styles.label}>Volume</ThemedText>
            <ThemedText style={styles.sliderValue}>{Math.round(volume * 100)}%</ThemedText>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={1}
            value={volume}
            onValueChange={setVolume}
            minimumTrackTintColor={padColor}
            maximumTrackTintColor={Colors.dark.backgroundTertiary}
            thumbTintColor={padColor}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sliderHeader}>
            <ThemedText style={styles.label}>Start Time</ThemedText>
            <ThemedText style={styles.sliderValue}>{formatTime(startTime)}</ThemedText>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={sample.duration}
            value={startTime}
            onValueChange={(val) => setStartTime(Math.min(val, endTime - 0.5))}
            minimumTrackTintColor={Colors.dark.accent}
            maximumTrackTintColor={Colors.dark.backgroundTertiary}
            thumbTintColor={Colors.dark.accent}
          />
        </View>

        <View style={styles.section}>
          <View style={styles.sliderHeader}>
            <ThemedText style={styles.label}>End Time</ThemedText>
            <ThemedText style={styles.sliderValue}>{formatTime(endTime)}</ThemedText>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={sample.duration}
            value={endTime}
            onValueChange={(val) => setEndTime(Math.max(val, startTime + 0.5))}
            minimumTrackTintColor={Colors.dark.accent}
            maximumTrackTintColor={Colors.dark.backgroundTertiary}
            thumbTintColor={Colors.dark.accent}
          />
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <ThemedText style={styles.infoLabel}>Duration</ThemedText>
            <ThemedText style={styles.infoValue}>{formatTime(sample.duration)}</ThemedText>
          </View>
          <View style={styles.infoItem}>
            <ThemedText style={styles.infoLabel}>Format</ThemedText>
            <ThemedText style={[styles.infoValue, { color: padColor }]}>
              {sample.format.toUpperCase()}
            </ThemedText>
          </View>
          <View style={styles.infoItem}>
            <ThemedText style={styles.infoLabel}>Clip Length</ThemedText>
            <ThemedText style={styles.infoValue}>{formatTime(endTime - startTime)}</ThemedText>
          </View>
        </View>

        <Button onPress={handleSave} style={styles.saveButton}>
          Save Changes
        </Button>

        {padIndex !== undefined ? (
          <Pressable style={styles.secondaryButton} onPress={handleUnassign}>
            <Feather name="x-circle" size={18} color={Colors.dark.textSecondary} />
            <ThemedText style={styles.secondaryButtonText}>Unassign from Pad</ThemedText>
          </Pressable>
        ) : null}

        <Pressable style={styles.dangerButton} onPress={handleDelete}>
          <Feather name="trash-2" size={18} color={Colors.dark.error} />
          <ThemedText style={styles.dangerButtonText}>Delete Sample</ThemedText>
        </Pressable>
      </Animated.View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
  },
  previewContainer: {
    aspectRatio: 16 / 9,
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
    marginBottom: Spacing.xl,
    position: "relative",
  },
  videoPreview: {
    flex: 1,
  },
  playButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: -28,
    marginLeft: -28,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  section: {
    marginBottom: Spacing.xl,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: Colors.dark.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.lg,
    height: 52,
    color: Colors.dark.text,
    fontSize: 16,
    fontFamily: "Montserrat_500Medium",
  },
  sliderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sliderValue: {
    fontSize: 14,
    color: Colors.dark.text,
    fontWeight: "600",
  },
  slider: {
    width: "100%",
    height: 40,
  },
  infoRow: {
    flexDirection: "row",
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  infoItem: {
    flex: 1,
    alignItems: "center",
    gap: Spacing.xs,
  },
  infoLabel: {
    fontSize: 11,
    color: Colors.dark.textSecondary,
    textTransform: "uppercase",
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "600",
  },
  saveButton: {
    marginBottom: Spacing.md,
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.lg,
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  secondaryButtonText: {
    color: Colors.dark.textSecondary,
    fontSize: 15,
  },
  dangerButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  dangerButtonText: {
    color: Colors.dark.error,
    fontSize: 15,
  },
});
