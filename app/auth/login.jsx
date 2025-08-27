import React, { useState } from "react";
import axios from "axios";
import { Text, View, TextInput, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import styles from "../../style.js";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const router = useRouter();
  const handleLogin = async () => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!formData.email || !formData.password) {
      setError("Please fill all fields");
      return;
    }
    if (!emailRegex.test(formData.email)) {
      setError("Invalid Email.");
      return;
    }

    try {
      const response = await axios.post(
        "http://192.168.1.75:5000/api/auth/login",
        formData
      );

      if (response.status === 200) {
        const { token, user } = response.data;
        await AsyncStorage.setItem("token", token);
        await AsyncStorage.setItem("user", JSON.stringify(user));
        console.log("Login success:", response.data);
        router.replace("/home/homepage");
      }
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>

      <View style={{ width: "100%" }}>
        <Text style={styles.subtitle}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="example@gmail.com"
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={(text) =>
            setFormData((prev) => ({ ...prev, email: text }))
          }
          value={formData.email}
        />

        <Text style={styles.subtitle}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="********"
          autoCapitalize="none"
          secureTextEntry={true}
          onChangeText={(text) =>
            setFormData((prev) => ({ ...prev, password: text }))
          }
          value={formData.password}
        />

        {error ? (
          <Text style={{ color: "red", marginTop: 8 }}>{error}</Text>
        ) : null}
      </View>

      
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}
