
import { Redirect, useRouter } from "expo-router";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from "react";
import { View, Text } from "react-native"
import axios from "axios"
import Login from './auth/login';



export default function Index() {

  


  const router = useRouter();
  const verifyToken = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await axios.get("http://localhost:5000", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(response)

      if (response.status == 200) {
        router.replace("/home/homepage");
      }
    } catch (error) {
      console.error("Token verification failed:", error);
      // Type guard for error
      if (typeof error === "object" && error !== null && "response" in error) {
        const errResp = (error as any).response;
        if (errResp?.status === 400 || errResp?.status === 401) {
          await AsyncStorage.removeItem("token");
          await AsyncStorage.removeItem("user");
          router.replace("/auth/login");
        }
      }
    }
  };

  useEffect(() => {
    verifyToken();
  }, []);

  return (
    <View>
      <Text className="text-Black-500 text-center font-bold text-xl">Welcome to Gain Knowledge</Text>
      <Login/>
    </View>
  );
}