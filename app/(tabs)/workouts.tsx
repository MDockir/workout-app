import { useEffect, useState } from "react";

import { ActivityIndicator, FlatList, Text, View } from "react-native";

export default function WorkoutsScreen() {
  const [workouts, setWorkouts] = useState([]);

  const [loading, setLoading] = useState(true);

  async function loadData() {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );

      const data = await response.json();

      setWorkouts(data.slice(0, 10));
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" />

        <Text>Loading workouts...</Text>
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        padding: 10,
        backgroundColor: "#f4f4f4",
      }}
    >
      <FlatList
        data={workouts}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }: any) => (
          <View
            style={{
              backgroundColor: "#fff",
              padding: 20,
              marginBottom: 12,
              borderRadius: 16,
              shadowColor: "#000",
              shadowOpacity: 0.1,
              shadowRadius: 6,
              elevation: 4,
            }}
          >
            <Text
              style={{
                fontSize: 18,
                fontWeight: "bold",
              }}
            >
              💪 {item.title}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
