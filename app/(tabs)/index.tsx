import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

import { Accelerometer } from "expo-sensors";

export default function HomeScreen() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const sub = Accelerometer.addListener((data) => {
      const force = Math.abs(data.x) + Math.abs(data.y) + Math.abs(data.z);

      if (force > 2.5) {
        setRunning((prev) => !prev);
      }
    });

    return () => sub.remove();
  }, []);

  useEffect(() => {
    let interval: any;

    if (running) {
      interval = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: running ? "#1abc9c" : "#111",
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 35,
          fontWeight: "bold",
        }}
      >
        Workout Timer 💪
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 70,
          marginVertical: 20,
        }}
      >
        {time}s
      </Text>

      <Pressable
        onPress={() => setRunning(!running)}
        style={{
          backgroundColor: "#e74c3c",
          paddingHorizontal: 30,
          paddingVertical: 15,
          borderRadius: 15,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          {running ? "STOP" : "START"}
        </Text>
      </Pressable>

      <Text
        style={{
          color: "white",
          marginTop: 20,
        }}
      >
        Shake phone to start/stop ⚡
      </Text>
    </View>
  );
}
