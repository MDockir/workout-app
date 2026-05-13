import AsyncStorage from "@react-native-async-storage/async-storage";

export async function save(key, value) {
  await AsyncStorage.setItem(key, value);
}

export async function get(key) {
  return await AsyncStorage.getItem(key);
}
