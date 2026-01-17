import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MainMenuScreen from "@/screens/MainMenuScreen";
import GameScreen from "@/screens/GameScreen";
import SettingsModal from "@/screens/SettingsModal";
import HighScoresModal from "@/screens/HighScoresModal";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { Colors } from "@/constants/theme";

export type RootStackParamList = {
  MainMenu: undefined;
  Game: undefined;
  Settings: undefined;
  HighScores: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator
      screenOptions={{
        ...screenOptions,
        headerTintColor: Colors.dark.primary,
        contentStyle: {
          backgroundColor: Colors.dark.backgroundRoot,
        },
      }}
    >
      <Stack.Screen
        name="MainMenu"
        component={MainMenuScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Game"
        component={GameScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsModal}
        options={{
          presentation: "modal",
          headerTitle: "SETTINGS",
          headerTitleStyle: {
            fontFamily: "PressStart2P_400Regular",
            fontSize: 14,
            color: Colors.dark.primary,
          },
        }}
      />
      <Stack.Screen
        name="HighScores"
        component={HighScoresModal}
        options={{
          presentation: "modal",
          headerTitle: "HIGH SCORES",
          headerTitleStyle: {
            fontFamily: "PressStart2P_400Regular",
            fontSize: 14,
            color: Colors.dark.primary,
          },
        }}
      />
    </Stack.Navigator>
  );
}
