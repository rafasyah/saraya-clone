import { router } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Welcome() {
  const userName = "Gloria"; // you can replace with dynamic data later

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <View style={styles.logoWrapper}>
        <View style={styles.logoCircle}>
          <Image
         source={require("../../assets/images/sarayalogo.png")} // adjust path if needed
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.brand}>SARAYA</Text>
      </View>

      {/* Welcome Text */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>
          Selamat datang di Saraya,{"\n"}
          {userName}
        </Text>

        <Text style={styles.subtitle}>
          Mari kita mulai untuk mempersiapkan konten{"\n"}
          pilihan sesuai dengan kebutuhan kamu!
        </Text>
      </View>

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/survey1")} // change destination if needed
      >
        <Text style={styles.buttonText}>Mulai Sekarang!</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5E5E5",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  logoWrapper: {
    alignItems: "center",
    marginBottom: 30,
  },

  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 50,
    backgroundColor: "#C1121F",
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },

  logo: {
    width: "65%",
    height: "65%",
  },

  brand: {
    marginTop: 15,
    fontSize: 28,
    letterSpacing: 4,
    color: "#222",
    fontFamily: "serif",
  },

  textContainer: {
    alignItems: "center",
    marginBottom: 40,
  },

  title: {
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    color: "#222",
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 14,
    textAlign: "center",
    color: "#666",
    lineHeight: 22,
  },

  button: {
    width: "85%",
    height: 55,
    backgroundColor: "#C1121F",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});