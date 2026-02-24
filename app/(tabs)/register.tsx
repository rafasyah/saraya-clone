import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <View style={styles.logoCircle}>
        <Image
          source={require("../../assets/images/sarayalogo.png")} // adjust path if needed
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>Sign Up</Text>
      <Text style={styles.subtitle}>Daftar akun Anda</Text>

      {/* Name */}
      <TextInput
        placeholder="Nama"
        placeholderTextColor="#999"
        style={styles.input}
      />

      {/* Username */}
      <TextInput
        placeholder="Username"
        placeholderTextColor="#999"
        style={styles.input}
      />

      {/* Email */}
      <TextInput
        placeholder="Email"
        placeholderTextColor="#999"
        style={styles.input}
      />

      {/* Password */}
      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry={!showPassword}
          style={styles.passwordInput}
        />

        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Ionicons
            name={showPassword ? "eye-off-outline" : "eye-outline"}
            size={22}
            color="#999"
          />
        </TouchableOpacity>
      </View>

      {/* Register Button */}
      <TouchableOpacity style={styles.registerButton}>
        <Text style={styles.registerText}>Daftar</Text>
      </TouchableOpacity>

      {/* Divider */}
      <Text style={styles.or}>atau</Text>

      {/* Google */}
      <TouchableOpacity style={styles.socialButton}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/2991/2991148.png",
          }}
          style={styles.socialIcon}
        />
        <Text style={styles.socialText}>Daftar dengan Google</Text>
      </TouchableOpacity>

      {/* Login Link */}
      <View style={styles.loginRow}>
        <Text style={styles.loginText}>Sudah punya akun?</Text>
        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.loginLink}> Masuk</Text>
        </TouchableOpacity>
      </View>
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
    width: 90,
    height: 90,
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

  title: {
    fontSize: 32,
    marginTop: 20,
    color: "#666",
    fontWeight: "500",
  },

  subtitle: {
    fontSize: 16,
    color: "#777",
    marginBottom: 25,
  },

  input: {
    width: "100%",
    height: 55,
    backgroundColor: "#F2F2F2",
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 15,
    elevation: 2,
  },

  passwordContainer: {
    width: "100%",
    height: 55,
    backgroundColor: "#F2F2F2",
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
  },

  passwordInput: {
    flex: 1,
    paddingRight: 10,
  },

  registerButton: {
    width: "100%",
    height: 55,
    backgroundColor: "#C1121F",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },

  registerText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  or: {
    marginVertical: 20,
    color: "#777",
  },

  socialButton: {
    width: "100%",
    height: 55,
    backgroundColor: "#F2F2F2",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
    elevation: 2,
  },

  socialIcon: {
    width: 22,
    height: 22,
    marginRight: 10,
  },

  socialText: {
    color: "#555",
    fontSize: 15,
  },

  loginRow: {
    flexDirection: "row",
    marginTop: 10,
  },

  loginText: {
    color: "#777",
  },

  loginLink: {
    color: "#2A5DB0",
    fontWeight: "600",
  },
});