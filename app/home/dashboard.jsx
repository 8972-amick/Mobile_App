import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/FontAwesome";
import styles from "../../homepage.js";
import { useRouter } from "expo-router";
import Entypo from "@expo/vector-icons/Entypo";
import Octicons from "@expo/vector-icons/Octicons";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";

const Dashboard = () => {
  const router = useRouter();
  const [totalBooks, setTotalBooks] = useState(0);
  const [totalBorrowers, setTotalBorrowers] = useState(0);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://192.168.42.169:5000/api/books/");
        setTotalBooks(res.data.length);
        console.log(res.data.length);
      } catch (err) {
        console.log("eror while getting books");
      }
    };
    fetchBooks();
  }, []);

  useEffect(() => {
    const fetchBorrows = async ()=>{
        try {
          const res = await axios.get("http://localhost:5000/api/borrow/borrow");
          setTotalBorrowers(res.data.length);
          console.log("Hello",res.data.length);
          
          
        } catch (error) {
          console.error("Error fetching borrow records:", error);
          
        }
    }
    fetchBorrows();
  }, []);

  return (
    <View style={{ backgroundColor: "#f0f6ff", flex: 1, gap: 10 }}>
      <Text
        style={{
          color: "#000",
          fontSize: "30px",
          letterSpacing: 1,
          padding: 10,
        }}
      >
        Gain Knowledge Dashboard
      </Text>
      <View
        style={{
          backgroundColor: "#fff",
          padding: 10,
          borderRadius: 10,
          gap: 10,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Entypo name="book" size={34} color="black" />
        <View
          style={{
            backgroundColor: "#000",
            width: 200,
            padding: 10,
            borderRadius: 10,
          }}
        >
          <Text
            style={{
              color: "#fff",
              borderRadius: 5,
              fontSize: "large",
              letterSpacing: 1,
            }}
          >
            Books
          </Text>
          <Text style={{ color: "#fff" }}>{totalBooks}</Text>
        </View>
      </View>
      <View
        style={{
          backgroundColor: "#fff",
          padding: 10,
          borderRadius: 10,
          gap: 10,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Entypo name="users" size={34} color="black" />
        <View
          style={{
            backgroundColor: "#000",
            width: 200,
            padding: 10,
            borderRadius: 10,
          }}
        >
          <Text
            style={{
              color: "#fff",
              borderRadius: 5,
              fontSize: "large",
              letterSpacing: 1,
            }}
          >
            Borrowers
          </Text>
          <Text style={{ color: "#fff" }}>{totalBorrowers}</Text>
        </View>
      </View>
      <View
        style={{
          backgroundColor: "#fff",
          padding: 10,
          borderRadius: 10,
          gap: 10,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Octicons name="stack" size={34} color="black" />
        <View
          style={{
            backgroundColor: "#000",
            width: 200,
            padding: 10,
            borderRadius: 10,
          }}
        >
          <Text
            style={{
              color: "#fff",
              borderRadius: 5,
              fontSize: "large",
              letterSpacing: 1,
            }}
          >
            Borrow Records
          </Text>
          <Text style={{ color: "#fff" }}>123</Text>
        </View>
      </View>
    </View>
  );
};

export default Dashboard;
