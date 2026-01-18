import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import PerformScreen from "@/screens/PerformScreen";
import { HeaderTitle } from "@/components/HeaderTitle";
import { useScreenOptions } from "@/hooks/useScreenOptions";

export type PerformStackParamList = {
  Perform: undefined;
};

const Stack = createNativeStackNavigator<PerformStackParamList>();

export default function PerformStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Perform"
        component={PerformScreen}
        options={{
          headerTitle: () => <HeaderTitle title="TVDJ" />,
        }}
      />
    </Stack.Navigator>
  );
}
