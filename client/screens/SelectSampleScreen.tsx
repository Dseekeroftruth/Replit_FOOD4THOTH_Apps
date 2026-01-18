import React, { useCallback } from "react";
import { StyleSheet, View, FlatList, Pressable } from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import Animated, { FadeIn } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { EmptyState } from "@/components/EmptyState";
import { useSamples } from "@/context/SamplesContext";
import { Sample } from "@/types/sample";
import { Colors, BorderRadius, Spacing, PadColors } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, "SelectSample">;

export default function SelectSampleScreen() {
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { samples, assignToPad } = useSamples();

  const padIndex = route.params.padIndex;
  const padColor = PadColors[padIndex % PadColors.length];

  const handleSelectSample = useCallback(async (sample: Sample) => {
    await assignToPad(padIndex, sample.id);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    navigation.goBack();
  }, [padIndex, assignToPad, navigation]);

  const handleUpload = useCallback(() => {
    navigation.navigate("Upload");
  }, [navigation]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const renderItem = useCallback(
    ({ item, index }: { item: Sample; index: number }) => (
      <Animated.View entering={FadeIn.delay(index * 50).duration(300)}>
        <Pressable
          style={({ pressed }) => [
            styles.sampleItem,
            pressed && styles.pressed,
          ]}
          onPress={() => handleSelectSample(item)}
          testID={`button-select-sample-${item.id}`}
        >
          <View style={[styles.sampleIcon, { backgroundColor: padColor + "20" }]}>
            <Feather
              name={item.format.includes("mp") && !item.format.includes("mp3") ? "film" : "music"}
              size={20}
              color={padColor}
            />
          </View>
          <View style={styles.sampleInfo}>
            <ThemedText style={styles.sampleName} numberOfLines={1}>
              {item.name}
            </ThemedText>
            <ThemedText style={styles.sampleMeta}>
              {formatDuration(item.duration)} • {item.format.toUpperCase()}
            </ThemedText>
          </View>
          <Feather name="plus-circle" size={24} color={padColor} />
        </Pressable>
      </Animated.View>
    ),
    [handleSelectSample, padColor]
  );

  const keyExtractor = useCallback((item: Sample) => item.id, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={samples}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: insets.bottom + Spacing.xl,
          },
          samples.length === 0 && styles.emptyList,
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        ListHeaderComponent={
          samples.length > 0 ? (
            <View style={styles.header}>
              <View style={[styles.padPreview, { backgroundColor: padColor + "33", borderColor: padColor }]}>
                <ThemedText style={[styles.padNumber, { color: padColor }]}>
                  Pad {padIndex + 1}
                </ThemedText>
              </View>
              <ThemedText style={styles.headerText}>
                Select a sample to assign
              </ThemedText>
            </View>
          ) : null
        }
        ListEmptyComponent={
          <EmptyState
            title="No samples available"
            message="Upload your first video or audio sample to assign it to a pad"
            actionLabel="Upload Sample"
            onAction={handleUpload}
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    flexGrow: 1,
  },
  emptyList: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing.xl,
    gap: Spacing.md,
  },
  padPreview: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.sm,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  padNumber: {
    fontSize: 16,
    fontWeight: "700",
  },
  headerText: {
    fontSize: 14,
    color: Colors.dark.textSecondary,
  },
  sampleItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.sm,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  sampleIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.xs,
    justifyContent: "center",
    alignItems: "center",
  },
  sampleInfo: {
    flex: 1,
    gap: Spacing.xs,
  },
  sampleName: {
    fontSize: 16,
    fontWeight: "600",
  },
  sampleMeta: {
    fontSize: 13,
    color: Colors.dark.textSecondary,
  },
});
