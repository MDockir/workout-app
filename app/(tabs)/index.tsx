import { Accelerometer } from "expo-sensors";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function HomeScreen() {
  const [tid, setTid] = useState(0);
  const [kører, setKører] = useState(false);

  useEffect(() => {
    const sub = Accelerometer.addListener((data) => {
      const force = Math.abs(data.x) + Math.abs(data.y) + Math.abs(data.z);

      if (force > 2.5) {
        setKører((prev) => !prev);
      }
    });

    return () => sub.remove();
  }, []);

  useEffect(() => {
    let interval: any;

    if (kører) {
      interval = setInterval(() => {
        setTid((t) => t + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [kører]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: kører ? "#1abc9c" : "#111",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 35,
          color: "white",
          fontWeight: "bold",
        }}
      >
        Trænings Timer 💪
      </Text>

      <Text
        style={{
          fontSize: 80,
          color: "white",
          marginVertical: 30,
          fontWeight: "bold",
        }}
      >
        {tid}s
      </Text>

      <Pressable
        onPress={() => setKører(!kører)}
        style={{
          backgroundColor: "#e74c3c",
          paddingHorizontal: 35,
          paddingVertical: 18,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          {kører ? "STOP" : "START"}
        </Text>
      </Pressable>

      <Text
        style={{
          color: "white",
          marginTop: 25,
          fontSize: 18,
        }}
      >
        {kører ? "Træning i gang 🟢" : "Pause 🔴"}
      </Text>

      <Text
        style={{
          color: "#ccc",
          marginTop: 15,
          textAlign: "center",
        }}
      >
        Ryst telefonen for at starte eller stoppe ⚡
      </Text>
    </View>
  );
}
