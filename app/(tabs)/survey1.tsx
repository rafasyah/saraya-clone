import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function BusinessName() {
  const [businessName, setBusinessName] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1, width: "100%", alignItems: "center" }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Logo */}
        <View style={styles.logoCircle}>
          <Image
            source={require("@/assets/images/sarayalogo.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Question */}
        <Text style={styles.question}>Nama bisnis kamu apa?</Text>

        {/* Input */}
        <TextInput
          placeholder="Nama Bisnis"
          placeholderTextColor="#999"
          value={businessName}
          onChangeText={setBusinessName}
          style={styles.input}
        />

        {/* Spacer */}
        <View style={{ flex: 1 }} />

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/survey2")} // change route
        >
          <Text style={styles.buttonText}>Lanjut</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5E5E5",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 50,
    backgroundColor: "#C1121F",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    elevation: 5,
  },

  logo: {
    width: "65%",
    height: "65%",
  },

  question: {
    marginTop: 30,
    fontSize: 16,
    color: "#666",
    marginBottom: 15,
  },

  input: {
    width: "100%",
    height: 55,
    backgroundColor: "#F2F2F2",
    borderRadius: 12,
    paddingHorizontal: 15,
    elevation: 2,
  },

  button: {
    width: "100%",
    height: 55,
    backgroundColor: "#C1121F",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
    elevation: 3,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});