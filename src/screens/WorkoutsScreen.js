import { useEffect, useState } from "react";
import { FlatList, Text, View } from "react-native";

import { getExercises } from "../services/api";

export default function WorkoutsScreen() {
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    loadExercises();
  }, []);

  async function loadExercises() {
    const data = await getExercises();
    setExercises(data);
  }

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "#eee",
              padding: 15,
              marginBottom: 10,
              borderRadius: 10,
            }}
          >
            <Text>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}
