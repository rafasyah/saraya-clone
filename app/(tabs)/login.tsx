import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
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

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = () => {
    // TODO: Add authentication logic here
    // After successful login, navigate to tabs
    router.replace("/(tabs)");
  };

  const handleRegister = () => {
    router.push("/register");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Logo */}
      <View style={styles.logoCircle}>
        <Image
          source={require('../../assets/images/sarayalogo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      {/* Title */}
      <Text style={styles.title}>Sign In</Text>
      <Text style={styles.subtitle}>Masuk ke akun Anda</Text>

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

      {/* Remember + Forgot */}
      <View style={styles.row}>
        <Text style={styles.remember}>Ingat saya</Text>

        <TouchableOpacity>
          <Text style={styles.forgot}>Lupa password?</Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity 
        style={styles.loginButton}
        onPress={() => router.push("/welcome")}>
        <Text style={styles.loginText}>Masuk</Text>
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
        <Text style={styles.socialText}>Masuk dengan Google</Text>
      </TouchableOpacity>

      {/* Facebook */}
      <TouchableOpacity style={styles.socialButton}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
          }}
          style={styles.socialIcon}
        />
        <Text style={styles.socialText}>Masuk dengan Facebook</Text>
      </TouchableOpacity>

      {/* Register */}
      <View style={styles.registerRow}>
        <Text style={styles.registerText}>Belum punya akun?</Text>
        <TouchableOpacity onPress={handleRegister}>
          <Text style={styles.registerLink}> Daftar</Text>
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
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
  },

  passwordInput: {
    flex: 1,
    paddingRight: 10,
  },

  row: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  remember: {
    color: "#777",
  },

  forgot: {
    color: "#2A5DB0",
    fontWeight: "500",
  },

  loginButton: {
    width: "100%",
    height: 55,
    backgroundColor: "#C1121F",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },

  loginText: {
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

  registerRow: {
    flexDirection: "row",
    marginTop: 10,
  },

  registerText: {
    color: "#777",
  },

  registerLink: {
    color: "#2A5DB0",
    fontWeight: "600",
  },
});
