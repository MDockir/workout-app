import { Accelerometer } from "expo-sensors";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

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
    let interval;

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
      }}
    >
      <Text style={{ fontSize: 30 }}>Workout Timer</Text>

      <Text style={{ fontSize: 50 }}>{time}s</Text>

      <Text>{running ? "Running" : "Paused"}</Text>
    </View>
  );
}
