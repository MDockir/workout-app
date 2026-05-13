import { useState } from "react";

import { Switch, Text, View } from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function SettingsScreen() {
  const [dark, setDark] = useState(false);

  async function toggle(value: boolean) {
    setDark(value);

    await AsyncStorage.setItem("darkmode", value.toString());
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#111",
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 25,
          marginBottom: 20,
        }}
      >
        Dark Mode 🌙
      </Text>

      <Switch value={dark} onValueChange={toggle} />
    </View>
  );
}
