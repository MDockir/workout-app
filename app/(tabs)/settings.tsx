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
        backgroundColor: "#111",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 35,
          fontWeight: "bold",
          marginBottom: 30,
        }}
      >
        Indstillinger ⚙️
      </Text>

      <View
        style={{
          backgroundColor: "#1f1f1f",
          padding: 25,
          borderRadius: 20,
          width: "100%",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 22,
            marginBottom: 15,
          }}
        >
          Dark Mode 🌙
        </Text>

        <Switch value={dark} onValueChange={toggle} />
      </View>
    </View>
  );
}
