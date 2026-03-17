import { MaterialCommunityIcons } from "@expo/vector-icons";
import { BlurView } from "expo-blur";
import { isLiquidGlassAvailable } from "expo-glass-effect";
import { Tabs } from "expo-router";
import { Icon, Label, NativeTabs } from "expo-router/unstable-native-tabs";
import { SymbolView } from "expo-symbols";
import React from "react";
import { Platform, StyleSheet, View } from "react-native";

import Colors from "@/constants/colors";

function NativeTabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <Icon sf={{ default: "rectangle.grid.2x2", selected: "rectangle.grid.2x2.fill" }} />
        <Label>The Deck</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="draw">
        <Icon sf={{ default: "sparkles", selected: "sparkles" }} />
        <Label>Daily Draw</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="spreads">
        <Icon sf={{ default: "square.grid.3x3", selected: "square.grid.3x3.fill" }} />
        <Label>Spreads</Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="favorites">
        <Icon sf={{ default: "heart", selected: "heart.fill" }} />
        <Label>Saved</Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}

function ClassicTabLayout() {
  const isIOS = Platform.OS === "ios";
  const isWeb = Platform.OS === "web";

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.gold,
        tabBarInactiveTintColor: Colors.tabBar.inactive,
        tabBarStyle: {
          position: "absolute",
          backgroundColor: isIOS ? "transparent" : Colors.midnight,
          borderTopWidth: isWeb ? 1 : 0,
          borderTopColor: Colors.border,
          elevation: 0,
          ...(isWeb ? { height: 84 } : {}),
        },
        tabBarLabelStyle: {
          fontFamily: "Inter_500Medium",
          fontSize: 10,
          letterSpacing: 0.5,
        },
        tabBarBackground: () =>
          isIOS ? (
            <BlurView
              intensity={90}
              tint="dark"
              style={StyleSheet.absoluteFill}
            />
          ) : isWeb ? (
            <View
              style={[StyleSheet.absoluteFill, { backgroundColor: Colors.midnight }]}
            />
          ) : null,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "The Deck",
          tabBarIcon: ({ color }) =>
            isIOS ? (
              <SymbolView name="rectangle.grid.2x2.fill" tintColor={color} size={22} />
            ) : (
              <MaterialCommunityIcons name="cards" size={22} color={color} />
            ),
        }}
      />
      <Tabs.Screen
        name="draw"
        options={{
          title: "Daily Draw",
          tabBarIcon: ({ color }) =>
            isIOS ? (
              <SymbolView name="sparkles" tintColor={color} size={22} />
            ) : (
              <MaterialCommunityIcons name="star-four-points" size={22} color={color} />
            ),
        }}
      />
      <Tabs.Screen
        name="spreads"
        options={{
          title: "Spreads",
          tabBarIcon: ({ color }) =>
            isIOS ? (
              <SymbolView name="square.grid.3x3.fill" tintColor={color} size={22} />
            ) : (
              <MaterialCommunityIcons name="view-grid" size={22} color={color} />
            ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: "Saved",
          tabBarIcon: ({ color }) =>
            isIOS ? (
              <SymbolView name="heart.fill" tintColor={color} size={22} />
            ) : (
              <MaterialCommunityIcons name="heart" size={22} color={color} />
            ),
        }}
      />
    </Tabs>
  );
}

export default function TabLayout() {
  if (isLiquidGlassAvailable()) {
    return <NativeTabLayout />;
  }
  return <ClassicTabLayout />;
}
