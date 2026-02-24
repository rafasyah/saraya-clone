import { router } from "expo-router";
import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

export default function Congratulations() {
  return (
    <View style={styles.container}>
      {/* Top Red Section */}
      <View style={styles.topSection}>
        {/* Illustration Placeholder */}
        <View style={styles.imagePlaceholder}>
          {/* Add your image here later */}
          {/*
          <Image
            source={require("@/assets/images/congrats.png")}
            style={styles.image}
            resizeMode="contain"
          />
          */}
        </View>
      </View>

      {/* Bottom Content */}
      <SafeAreaView style={styles.bottomSection}>
        <Text style={styles.title}>Congratulations!</Text>

        <Text style={styles.subtitle}>
          Terima kasih sudah mengisi survei.
        </Text>

        <Text style={styles.subtitle}>
          Mulai belajar dan raih hadiah untuk berkembang
        </Text>

        <Text style={styles.subtitle}>
          lebih cepat!
        </Text>

        <Text style={styles.smallText}>
          Rekomendasi kelas untuk kamu sudah siap
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/homeflow" as any)}
        >
          <Text style={styles.buttonText}>Belajar Sekarang!</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#C1121F",
    overflow: 'hidden',
  },

  topSection: {
    height: 330,
    backgroundColor: "#C1121F",
    justifyContent: "flex-end",
    alignItems: "center",
    
  },

  imagePlaceholder: {
    width: "80%",
    height: 220,
    marginBottom: -60,
    justifyContent: "center",
    alignItems: "center",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  bottomSection: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 30,
    paddingTop: 80,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    backgroundColor: "#ffff"
  },

  title: {
    fontSize: 28,
    color: "#C1121F",
    fontWeight: "600",
    marginBottom: 20,
  },

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#333",
    marginBottom: 6,
  },

  smallText: {
    marginTop: 40,
    marginBottom: 20,
    color: "#888",
    fontSize: 14,
    textAlign: "center",
  },

  button: {
    width: "100%",
    height: 55,
    backgroundColor: "#C1121F",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});