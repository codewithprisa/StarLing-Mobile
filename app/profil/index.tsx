import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";

export default function ProfilPage() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Profile Siswa</Text>
      </View>

      <View style={styles.profileSection}>
        <Image
          source={require("../../assets/images/chika.jpg")}
          style={styles.avatar}/>
        <Text style={styles.name}>Anomali Tung Tung</Text>
        <Text style={styles.role}>Siswa</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informasi Akun</Text>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>chika@gmail.com</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>NIS</Text>
          <Text style={styles.value}>20233122</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Kelas</Text>
          <Text style={styles.value}>XI RPL 1</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Username</Text>
          <Text style={styles.value}>Chikjzl</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace("./landing")}>
  <Text style={styles.logoutText}>Keluar</Text>
</TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F9FF", padding: 16 },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  back: {
    fontSize: 18,
    color: "#8CA9FF",
    marginRight: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#3A4A66",
  },

  profileSection: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  name: { fontSize: 22, fontWeight: "bold", color: "#3A4A66" },
  role: { color: "gray", fontSize: 14 },

  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 10 },

  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  label: { color: "gray" },
  value: { fontWeight: "bold", color: "#3A4A66" },

  logoutBtn: {
    backgroundColor: "#FF6B6B",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  logoutText: { color: "white", fontWeight: "bold" },
});
