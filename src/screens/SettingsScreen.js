import { useState } from "react";

import { Switch, Text, View } from "react-native";

import { save } from "../storage/storage";

export default function SettingsScreen() {
  const [dark, setDark] = useState(false);

  function toggle(value) {
    setDark(value);

    save("darkmode", value.toString());
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Dark Mode</Text>

      <Switch value={dark} onValueChange={toggle} />
    </View>
  );
}
