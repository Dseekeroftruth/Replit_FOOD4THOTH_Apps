import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HeaderButton } from "@react-navigation/elements";
import { Feather } from "@expo/vector-icons";

import MainTabNavigator from "@/navigation/MainTabNavigator";
import UploadScreen from "@/screens/UploadScreen";
import SelectSampleScreen from "@/screens/SelectSampleScreen";
import SampleDetailScreen from "@/screens/SampleDetailScreen";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { Colors } from "@/constants/theme";

export type RootStackParamList = {
  Main: undefined;
  Upload: undefined;
  SelectSample: { padIndex: number };
  SampleDetail: { sampleId: string; padIndex?: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Main"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Upload"
        component={UploadScreen}
        options={({ navigation }) => ({
          presentation: "modal",
          headerTitle: "Upload Sample",
          headerLeft: () => (
            <HeaderButton
              onPress={() => navigation.goBack()}
              pressColor={Colors.dark.primary + "33"}
            >
              <Feather name="x" size={24} color={Colors.dark.text} />
            </HeaderButton>
          ),
        })}
      />
      <Stack.Screen
        name="SelectSample"
        component={SelectSampleScreen}
        options={{
          presentation: "modal",
          headerTitle: "Select Sample",
        }}
      />
      <Stack.Screen
        name="SampleDetail"
        component={SampleDetailScreen}
        options={{
          headerTitle: "Edit Sample",
        }}
      />
    </Stack.Navigator>
  );
}
