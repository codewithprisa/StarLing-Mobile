import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Index() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem("userToken");
      setIsLoggedIn(!!token);
    })();
  }, []);
  if (isLoggedIn === null) return null;
  if (isLoggedIn) {
    return <Redirect href="./(tabs)/siswa" />;
  }
  return <Redirect href="../landing" />;
}