import React, { useState, useRef } from "react";
import { StyleSheet, View, TextInput, Pressable, Platform, ActivityIndicator } from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system";
import { Video, ResizeMode, AVPlaybackStatus } from "expo-av";
import * as Haptics from "expo-haptics";
import Animated, { FadeIn } from "react-native-reanimated";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { Button } from "@/components/Button";
import { useSamples } from "@/context/SamplesContext";
import { Sample } from "@/types/sample";
import { Colors, BorderRadius, Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function UploadScreen() {
  const headerHeight = useHeaderHeight();
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const { addSample } = useSamples();
  const videoRef = useRef<Video>(null);

  const [selectedFile, setSelectedFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [sampleName, setSampleName] = useState("");
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePickFile = async () => {
    try {
      setError(null);
      const result = await DocumentPicker.getDocumentAsync({
        type: ["video/*", "audio/*"],
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets.length > 0) {
        const file = result.assets[0];
        setSelectedFile(file);
        const fileName = file.name.replace(/\.[^/.]+$/, "");
        setSampleName(fileName);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }
    } catch (err) {
      console.error("Document picker error:", err);
      setError("Failed to select file. Please try again.");
    }
  };

  const handleVideoLoad = (status: AVPlaybackStatus) => {
    if (status.isLoaded && status.durationMillis) {
      setDuration(status.durationMillis / 1000);
    }
  };

  const handleSave = async () => {
    if (!selectedFile || !sampleName.trim()) return;

    setIsLoading(true);
    try {
      const fileExtension = selectedFile.name.split(".").pop() || "mp4";
      const newSample: Sample = {
        id: `sample_${Date.now()}`,
        name: sampleName.trim(),
        uri: selectedFile.uri,
        duration: duration || 10,
        format: fileExtension,
        createdAt: Date.now(),
        volume: 1,
        startTime: 0,
        endTime: duration || 10,
      };

      await addSample(newSample);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      navigation.goBack();
    } catch (err) {
      console.error("Save error:", err);
      setError("Failed to save sample. Please try again.");
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsLoading(false);
    }
  };

  const getFileIcon = () => {
    if (!selectedFile) return "upload";
    const ext = selectedFile.name.split(".").pop()?.toLowerCase();
    if (["mp4", "mov", "avi", "mkv", "webm"].includes(ext || "")) return "film";
    if (["mp3", "wav", "aac", "m4a", "ogg"].includes(ext || "")) return "music";
    return "file";
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <KeyboardAwareScrollViewCompat
      style={styles.container}
      contentContainerStyle={{
        paddingTop: headerHeight + Spacing.xl,
        paddingBottom: insets.bottom + Spacing.xl,
        paddingHorizontal: Spacing.lg,
        flexGrow: 1,
      }}
    >
      <Animated.View entering={FadeIn.duration(300)}>
        <Pressable
          style={[styles.uploadArea, selectedFile && styles.uploadAreaSelected]}
          onPress={handlePickFile}
          testID="button-pick-file"
        >
          {selectedFile ? (
            <View style={styles.previewContainer}>
              {selectedFile.mimeType?.startsWith("video/") ? (
                <Video
                  ref={videoRef}
                  source={{ uri: selectedFile.uri }}
                  style={styles.videoPreview}
                  resizeMode={ResizeMode.CONTAIN}
                  shouldPlay={false}
                  isMuted
                  onLoad={handleVideoLoad}
                />
              ) : (
                <View style={styles.audioPreview}>
                  <Feather name="music" size={48} color={Colors.dark.accent} />
                </View>
              )}
              <View style={styles.fileInfo}>
                <ThemedText style={styles.fileName} numberOfLines={1}>
                  {selectedFile.name}
                </ThemedText>
                {duration > 0 ? (
                  <ThemedText style={styles.fileDuration}>
                    {formatDuration(duration)}
                  </ThemedText>
                ) : null}
              </View>
            </View>
          ) : (
            <View style={styles.uploadPlaceholder}>
              <View style={styles.uploadIconContainer}>
                <Feather name="upload" size={32} color={Colors.dark.primary} />
              </View>
              <ThemedText style={styles.uploadText}>
                Tap to select video or audio
              </ThemedText>
              <ThemedText style={styles.uploadHint}>
                Supports MP4, MOV, MP3, WAV, and more
              </ThemedText>
            </View>
          )}
        </Pressable>

        {selectedFile ? (
          <View style={styles.formSection}>
            <ThemedText style={styles.label}>Sample Name</ThemedText>
            <TextInput
              style={styles.input}
              value={sampleName}
              onChangeText={setSampleName}
              placeholder="Enter sample name"
              placeholderTextColor={Colors.dark.textSecondary}
              testID="input-sample-name"
            />
          </View>
        ) : null}

        {error ? (
          <View style={styles.errorContainer}>
            <Feather name="alert-circle" size={16} color={Colors.dark.error} />
            <ThemedText style={styles.errorText}>{error}</ThemedText>
          </View>
        ) : null}

        <View style={styles.spacer} />

        <Button
          onPress={handleSave}
          disabled={!selectedFile || !sampleName.trim() || isLoading}
          style={styles.saveButton}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            "Save Sample"
          )}
        </Button>
      </Animated.View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.dark.backgroundRoot,
  },
  uploadArea: {
    backgroundColor: Colors.dark.backgroundDefault,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.dark.backgroundTertiary,
    borderStyle: "dashed",
    overflow: "hidden",
    marginBottom: Spacing.xl,
  },
  uploadAreaSelected: {
    borderStyle: "solid",
    borderColor: Colors.dark.primary,
  },
  uploadPlaceholder: {
    padding: Spacing["4xl"],
    alignItems: "center",
    gap: Spacing.md,
  },
  uploadIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: Colors.dark.primary + "20",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: "600",
  },
  uploadHint: {
    fontSize: 13,
    color: Colors.dark.textSecondary,
    textAlign: "center",
  },
  previewContainer: {
    aspectRatio: 16 / 9,
    position: "relative",
  },
  videoPreview: {
    flex: 1,
  },
  audioPreview: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.dark.backgroundSecondary,
  },
  fileInfo: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.md,
    backgroundColor: "rgba(0,0,0,0.8)",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  fileName: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
  },
  fileDuration: {
    fontSize: 13,
    color: Colors.dark.accent,
    marginLeft: Spacing.md,
  },
  formSection: {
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
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.dark.error + "20",
    padding: Spacing.md,
    borderRadius: BorderRadius.xs,
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  errorText: {
    color: Colors.dark.error,
    fontSize: 14,
  },
  spacer: {
    flex: 1,
    minHeight: Spacing["3xl"],
  },
  saveButton: {
    marginTop: Spacing.lg,
  },
});
