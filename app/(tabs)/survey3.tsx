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

export default function ChallengeScreen() {
  const [selected, setSelected] = useState<string | null>(
    "Manajemen Keuangan"
  );

  const options = [
    "Manajemen Keuangan",
    "Pemasaran",
    "Operasional",
    "Modal Usaha",
    "Lainnya",
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <Image
        source={require("@/assets/images/sarayalogo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Question */}
      <Text style={styles.question}>
        Apa tantangan terbesar yang Anda hadapi saat ini dalam membangun bisnis?
      </Text>

      {/* Options */}
      <View style={styles.optionContainer}>
        {options.map((item) => {
          const active = selected === item;

          return (
            <TouchableOpacity
              key={item}
              style={[styles.option, active && styles.optionActive]}
              onPress={() => setSelected(item)}
            >
              <Text
                style={[
                  styles.optionText,
                  active && { color: "#fff", fontWeight: "600" },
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
        style={styles.continueButton}
        onPress={() => router.push("/survey4")}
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
    paddingHorizontal: 25,
    paddingTop: 40,
  },

  logo: {
    width: 80,
    height: 80,
    marginBottom: 30,
  },

  question: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 22,
  },

  optionContainer: {
    width: "100%",
    gap: 14,
  },

  option: {
    height: 50,
    borderRadius: 14,
    backgroundColor: "#F4F4F4",
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },

  optionActive: {
    backgroundColor: "#C1121F",
  },

  optionText: {
    color: "#555",
    fontSize: 15,
  },

  continueButton: {
    position: "absolute",
    bottom: 40,
    width: "90%",
    height: 55,
    backgroundColor: "#C1121F",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },

  continueText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});