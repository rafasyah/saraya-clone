import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function BusinessCategory() {
  const [selected, setSelected] = useState<string | null>(null);

  const categories = [
    "Makanan/Minuman",
    "Pakaian",
    "Kerajinan",
    "Retail",
    "Jasa",
    "Lainnya",
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <View style={styles.logoCircle}>
        <Image
          source={require("@/assets/images/sarayalogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Question */}
      <Text style={styles.question}>Bisnis kamu di bidang apa?</Text>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {categories.map((item) => {
          const active = selected === item;

          return (
            <TouchableOpacity
              key={item}
              style={[styles.optionButton, active && styles.optionActive]}
              onPress={() => setSelected(item)}
            >
              <Text
                style={[
                  styles.optionText,
                  active && styles.optionTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        style={[
          styles.continueButton,
          !selected && { opacity: 0.5 },
        ]}
        disabled={!selected}
        onPress={() => router.push("/survey3")} // change route
      >
        <Text style={styles.continueText}>Lanjut</Text>
      </TouchableOpacity>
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
    fontSize: 18,
    color: "#666",
    marginBottom: 30,
    textAlign: "center",
  },

  optionsContainer: {
    width: "100%",
    gap: 15,
  },

  optionButton: {
    width: "100%",
    height: 55,
    backgroundColor: "#F2F2F2",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },

  optionActive: {
    backgroundColor: "#C1121F",
  },

  optionText: {
    fontSize: 16,
    color: "#666",
  },

  optionTextActive: {
    color: "white",
    fontWeight: "600",
  },

  continueButton: {
    width: "100%",
    height: 55,
    backgroundColor: "#C1121F",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
    elevation: 3,
  },

  continueText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});