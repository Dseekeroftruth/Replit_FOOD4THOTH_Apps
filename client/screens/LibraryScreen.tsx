import React, { useState, useCallback } from "react";
import { StyleSheet, View, FlatList, TextInput, Alert, RefreshControl, Platform } from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import Animated, { FadeIn } from "react-native-reanimated";

import { SampleCard } from "@/components/SampleCard";
import { EmptyState } from "@/components/EmptyState";
import { useSamples } from "@/context/SamplesContext";
import { Sample } from "@/types/sample";
import { Colors, BorderRadius, Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function LibraryScreen() {
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { samples, removeSample, isLoading } = useSamples();

  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const filteredSamples = samples.filter((sample) =>
    sample.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpload = useCallback(() => {
    navigation.navigate("Upload");
  }, [navigation]);

  const handleSamplePress = useCallback((sample: Sample) => {
    navigation.navigate("SampleDetail", { sampleId: sample.id });
  }, [navigation]);

  const handleDeleteSample = useCallback((sample: Sample) => {
    if (Platform.OS === "web") {
      if (confirm(`Delete "${sample.name}"? This cannot be undone.`)) {
        removeSample(sample.id);
      }
    } else {
      Alert.alert(
        "Delete Sample",
        `Are you sure you want to delete "${sample.name}"? This cannot be undone.`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => removeSample(sample.id),
          },
        ]
      );
    }
  }, [removeSample]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setRefreshing(false);
  }, []);

  const renderItem = useCallback(
    ({ item, index }: { item: Sample; index: number }) => (
      <SampleCard
        sample={item}
        onPress={() => handleSamplePress(item)}
        onDelete={() => handleDeleteSample(item)}
        index={index}
      />
    ),
    [handleSamplePress, handleDeleteSample]
  );

  const keyExtractor = useCallback((item: Sample) => item.id, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredSamples}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: tabBarHeight + Spacing.xl,
          },
          filteredSamples.length === 0 && styles.emptyList,
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.dark.primary}
          />
        }
        ListHeaderComponent={
          <Animated.View style={styles.searchContainer} entering={FadeIn.duration(300)}>
            <Feather name="search" size={18} color={Colors.dark.textSecondary} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search samples..."
              placeholderTextColor={Colors.dark.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
              testID="input-search"
            />
            {searchQuery.length > 0 ? (
              <Feather
                name="x"
                size={18}
                color={Colors.dark.textSecondary}
                onPress={() => setSearchQuery("")}
              />
            ) : null}
          </Animated.View>
        }
        ListEmptyComponent={
          <EmptyState
            title="No samples yet"
            message="Upload your first video or audio sample to start creating"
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
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
    height: 48,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: Colors.dark.text,
    fontSize: 16,
    fontFamily: "Montserrat_500Medium",
  },
});
