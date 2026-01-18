import React, { useState, useCallback } from "react";
import { StyleSheet, View, Dimensions } from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { FadeIn, LinearTransition } from "react-native-reanimated";

import { TriggerPad } from "@/components/TriggerPad";
import { TransportControls } from "@/components/TransportControls";
import { useSamples } from "@/context/SamplesContext";
import { Colors, PadColors, Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

const TOTAL_PADS = 12;
const { width: screenWidth } = Dimensions.get("window");
const PAD_GAP = Spacing.sm;
const GRID_PADDING = Spacing.lg;

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function PerformScreen() {
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const navigation = useNavigation<NavigationProp>();
  const { padAssignments, getSampleForPad } = useSamples();

  const [playingPads, setPlayingPads] = useState<Set<number>>(new Set());
  const [masterVolume, setMasterVolume] = useState(0.8);
  const [isGlobalPlaying, setIsGlobalPlaying] = useState(false);

  const handlePadPress = useCallback((index: number) => {
    const sample = getSampleForPad(index);
    if (!sample) {
      navigation.navigate("SelectSample", { padIndex: index });
      return;
    }

    setPlayingPads((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  }, [getSampleForPad, navigation]);

  const handlePadLongPress = useCallback((index: number) => {
    const sample = getSampleForPad(index);
    if (sample) {
      navigation.navigate("SampleDetail", { sampleId: sample.id, padIndex: index });
    } else {
      navigation.navigate("SelectSample", { padIndex: index });
    }
  }, [getSampleForPad, navigation]);

  const handlePlayPause = useCallback(() => {
    if (isGlobalPlaying) {
      setPlayingPads(new Set());
    }
    setIsGlobalPlaying(!isGlobalPlaying);
  }, [isGlobalPlaying]);

  const handleStop = useCallback(() => {
    setPlayingPads(new Set());
    setIsGlobalPlaying(false);
  }, []);

  const getPadColor = (index: number) => {
    const assignment = padAssignments.find((p) => p.padIndex === index);
    return assignment?.color || PadColors[index % PadColors.length];
  };

  const pads = Array.from({ length: TOTAL_PADS }, (_, i) => i);

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: headerHeight + Spacing.md,
          paddingBottom: tabBarHeight + Spacing.md,
        },
      ]}
    >
      <Animated.View
        style={styles.grid}
        entering={FadeIn.duration(400)}
        layout={LinearTransition}
      >
        {pads.map((index) => (
          <TriggerPad
            key={index}
            index={index}
            sample={getSampleForPad(index)}
            color={getPadColor(index)}
            isPlaying={playingPads.has(index)}
            onPress={() => handlePadPress(index)}
            onLongPress={() => handlePadLongPress(index)}
          />
        ))}
      </Animated.View>

      <View style={styles.controlsContainer}>
        <TransportControls
          isPlaying={playingPads.size > 0}
          onPlayPause={handlePlayPause}
          onStop={handleStop}
          volume={masterVolume}
          onVolumeChange={setMasterVolume}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  grid: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    alignContent: "center",
    gap: PAD_GAP,
    paddingHorizontal: GRID_PADDING,
  },
  controlsContainer: {
    paddingBottom: Spacing.md,
  },
});
