import React, { useState } from "react";
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet, ImageBackground,} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleLogin() {
    if (!email.trim() || !password.trim()) {
      alert("Harap isi semua field!");
      return;
    } alert("Login berhasil! Silahkan menikmati waktu konseling anda");
    router.replace("./(tabs)/siswa");
  }
  const goBackToLanding = () => {
    router.replace("../landing"); 
  };

  return (
    <ImageBackground style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={goBackToLanding}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Login</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}/>
        <Text style={styles.title}>Selamat Datang</Text>
        <Text style={styles.subtitle}>Di Sistem Manajemen Perpustakaan</Text>
        <TextInput placeholder="Gmail" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" style={styles.input}/>
        <View style={styles.passwordWrapper}>
          <TextInput placeholder="Password" secureTextEntry={!showPassword} value={password} onChangeText={setPassword} style={[styles.input, { paddingRight: 45 }]}/>
          <TouchableOpacity style={styles.eyeBtn}
            onPress={() => setShowPassword(!showPassword)}>
            <Image
              source={ showPassword
                  ? require("../../assets/icons/buka.png")
                  : require("../../assets/icons/tutup.png")
              } style={styles.eyeIcon}/>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginText}>Masuk</Text>
        </TouchableOpacity>
        <Text style={styles.registerText}>
          Belum punya akun?{" "}
          <Text style={styles.registerLink} onPress={() => router.push("./register")}>
            Daftar sekarang
          </Text>
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    resizeMode: "cover",
    alignItems: "center",
    justifyContent: "flex-start",
    backgroundColor: "#D8E2F1",
  },
  header: {
    width: "100%",
    paddingVertical: 15,
    backgroundColor: "#8FABD4",
    alignItems: "center",
    marginTop: 45,
    flexDirection: "row",         
    justifyContent: "center",
    position: "relative",
  },
  backButton: {
    position: "absolute",
    left: 20,
    zIndex: 10,
    padding: 5,
  },
  headerText: { 
    fontSize: 20, 
    color: "white", 
    fontWeight: "600" 
  },
  card: {
    width: "88%",
    backgroundColor: "white",
    marginTop: 40,
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  logo: { width: 80, height: 80, marginBottom: 10 },
  title: { fontSize: 22, fontWeight: "700" },
  subtitle: { color: "#777", marginBottom: 20 },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#C9D6EA",
    borderRadius: 12,
    padding: 12,
    marginTop: 10,
  },
  passwordWrapper: { width: "100%", position: "relative" },
  eyeBtn: { position: "absolute", right: 10, top: 20 },
  eyeIcon: { width: 22, height: 22, opacity: 0.75 },
  loginBtn: {
    backgroundColor: "#8FABD4",
    width: "100%",
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
  },
  loginText: { color: "white", fontWeight: "600", fontSize: 16 },
  registerText: { marginTop: 15, color: "#444" },
  registerLink: { color: "#5A7DCB", fontWeight: "600" },
});