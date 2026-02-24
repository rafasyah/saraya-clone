import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const WelcomeScreen: React.FC = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Red Shape */}
      <View style={styles.headerShape} />

      {/* Logo Circle */}
      <View style={styles.logoWrapper}>
        <View style={styles.logoCircle}>
          {/* Replace with Image if you have logo */}
          <Image source={require('../../assets/images/sarayalogo.png')} 
         style={styles.logoImage}
    resizeMode="contain"/>
        </View>
      </View>

      {/* Title */}
      <Text style={styles.title}>SARAYA</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Master Finance, Earn Rewards,{"\n"}Grow Faster!
      </Text>

      {/* Button */}
      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push("/login")}>
        <Text style={styles.buttonText}>Mulai Sekarang!</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5E5E5",
    alignItems: "center",
    justifyContent: "flex-start",
  },

  headerShape: {
    width: "100%",
    height: 220,
    backgroundColor: "#C1121F",
    borderBottomLeftRadius: 120,
    borderBottomRightRadius: 0,
    position: "absolute",
    top: 0,
  },

  logoWrapper: {
    marginTop: 140,
    alignItems: "center",
    justifyContent: "center",
  },

  logoCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#C1121F",
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  logoText: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
  },

  title: {
    marginTop: 16,
    fontSize: 28,
    letterSpacing: 3,
    color: "#333",
    fontFamily: "serif",
  },

  subtitle: {
    marginTop: 12,
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    lineHeight: 20,
  },

  button: {
    marginTop: 40,
    backgroundColor: "#C1121F",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 25,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  logoImage: {
  width: 50,   // 👈 adjust this number
  height: 50,  // 👈 adjust this number
},
});