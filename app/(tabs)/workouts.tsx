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
          backgroundColor: "#111",
        }}
      >
        <ActivityIndicator size="large" color="white" />

        <Text
          style={{
            color: "white",
            marginTop: 20,
          }}
        >
          Henter træninger...
        </Text>
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#111",
        padding: 15,
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Workouts 🔥
      </Text>

      <FlatList
        data={workouts}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }: any) => (
          <View
            style={{
              backgroundColor: "#1f1f1f",
              padding: 20,
              marginBottom: 15,
              borderRadius: 18,
            }}
          >
            <Text
              style={{
                color: "white",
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
