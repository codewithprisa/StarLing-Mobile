import React, { useState } from "react";
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet, ScrollView,} from "react-native";
import { useRouter } from "expo-router";

export default function RegisterPage() {
  const router = useRouter();

  const [nik, setNik] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleRegister() {
    if (!nik || !username || !email || !password) {
      alert("Semua data harus diisi!");
      return;
    } alert("Registrasi berhasil!");
    router.push("/login");
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← Kembali</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Register</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView contentContainerStyle={styles.formWrapper}>
        <View style={styles.card}>
          <Image
            source={require("../../assets/images/logo.png")}
            style={styles.logo}/>
          <Text style={styles.title}>Selamat Datang, Pendatang Baru!</Text>
          <Text style={styles.subtitle}>Silahkan membuat akun baru</Text>
          <View style={styles.row}>
            <TextInput
              placeholder="NIK"
              value={nik}
              onChangeText={setNik}
              style={styles.halfInput} />
            <TextInput
              placeholder="Username"
              value={username}
              onChangeText={setUsername}
              style={styles.halfInput} />
          </View>
          <TextInput
            placeholder="Email address"
            value={email}
            onChangeText={setEmail}
            style={styles.input} />

          <View style={styles.passwordWrapper}>
            <TextInput
              placeholder="Create Password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              style={[styles.input, { paddingRight: 45 }]} />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeBtn} >
              <Image
                source={showPassword
                    ? require("../../assets/icons/buka.png")
                    : require("../../assets/icons/tutup.png")
                } style={styles.eyeIcon}/>
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.submitBtn} onPress={handleRegister}>
            <Text style={styles.submitText}>Lanjutkan →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#D8E2F1",
  },

  header: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 18,
    paddingHorizontal: 18,
    backgroundColor: "#8FABD4",
    marginTop: 40,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },

  backButton: {
    color: "white",
    fontSize: 16,
  },

  headerTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },

  formWrapper: {
    paddingTop: 30,
    paddingHorizontal: 22,
    paddingBottom: 50,
  },

  card: {
    backgroundColor: "white",
    width: "100%",
    padding: 25,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 5,
  },

  logo: {
    width: 85,
    height: 85,
    alignSelf: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 5,
  },

  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: 22,
  },

  /* ROW FIXED */
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 12,
  },

  /* BIAR GA KEPANJANGAN */
  halfInput: {
    width: "48%",
    borderWidth: 1,
    borderColor: "#8FABD4",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    fontSize: 14,
  },

  input: {
    borderWidth: 1,
    borderColor: "#8FABD4",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    marginTop: 14,
    fontSize: 14,
  },

  passwordWrapper: {
    position: "relative",
    width: "100%",
  },

  eyeBtn: {
    position: "absolute",
    right: 12,
    top: 30,
  },

  eyeIcon: {
    width: 22,
    height: 22,
    opacity: 0.7,
  },

  submitBtn: {
    backgroundColor: "#8FABD4",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 26,
  },

  submitText: {
    textAlign: "center",
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
