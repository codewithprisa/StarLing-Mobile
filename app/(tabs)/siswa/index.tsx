import React from "react";
import { View, Text, ScrollView, Image, StyleSheet, TouchableOpacity, } from "react-native";
import { useRouter } from "expo-router";

export default function DashboardSiswa() {
  const router = useRouter();

const guru = [
    { nama: "Bu Ika Rafika",  foto: require("../../../assets/images/guru1.jpg"), jadwal: "Senin, 08:00 - 10:00" },
    { nama: "Bu Nadya", foto: require("../../../assets/images/guru2.jpg"), jadwal: "Selasa, 10:00 - 12:00" },
    { nama: "Bu Kasandra",  foto: require("../../../assets/images/guru3.jpg"), jadwal: "Rabu, 13:00 - 15:00" },
    { nama: "Bu Heni", foto: require("../../../assets/images/guru4.jpg"), jadwal: "Kamis, 09:00 - 11:00" },
  ];

  const pengingat = [
    { guru: "Bu Ika Rafika", tanggal: "25 Nov 2025", waktu: "08:30" },
    { guru: "Bu Heni", tanggal: "26 Nov 2025", waktu: "10:30" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.navbar}>
        <Text style={styles.logo}>StarLing</Text>
        <View style={styles.navButtons}>
          <TouchableOpacity onPress={() => router.push("/riwayat")}>
            <Text style={styles.navButton}>Riwayat</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push("/profil")}>
            <Text style={styles.navButton}>Profil</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scroll}>
        <Text style={styles.title}>Selamat Datang Siswa!</Text>
        <View style={styles.guruGrid}>
          {guru.map((g, i) => (
            <View key={i} style={styles.card}>
              <Image source={g.foto} style={styles.guruImage} />
              <Text style={styles.guruName}>{g.nama}</Text>
              <Text style={styles.guruSchedule}>{g.jadwal}</Text>
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Ajukan Konseling</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.calendar}>
          <Text style={styles.subTitle}>December 2025</Text>
          <View style={styles.daysRow}>
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <Text key={i} style={styles.day}>{d}</Text>
            ))}
          </View>
          <View style={styles.daysGrid}>
            {Array.from({ length: 30 }, (_, i) => (
              <Text
                key={i} style={[styles.dayBox, i + 1 === 10 && styles.today]}>
                {i + 1}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.pengingat}>
          <Text style={styles.subTitle}>Upcoming Konseling</Text>
          {pengingat.map((p, i) => (
            <View key={i} style={styles.pengingatItem}>
              <View>
                <Text style={styles.bold}>{p.guru}</Text>
                <Text style={styles.gray}>{p.tanggal}</Text>
              </View>
              <Text style={styles.waktu}>{p.waktu}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7F9FF" },
  navbar: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, backgroundColor: "white", borderBottomWidth: 1, borderBottomColor: "#eee",
  },
  logo: { fontSize: 24, fontWeight: "bold", color: "#8CA9FF" },
  navButtons: { flexDirection: "row", gap: 24 },
  navButton: { fontSize: 16, color: "#555" },
  scroll: { flex: 1, padding: 16 },
  title: { fontSize: 28, fontWeight: "bold", color: "#333", marginBottom: 20 },
  guruGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", marginBottom: 24 },
  card: { width: "48%", backgroundColor: "white", padding: 16, borderRadius: 16, alignItems: "center", marginBottom: 16, elevation: 5, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 10,
  },
  guruImage: { width: 84, height: 84, borderRadius: 42, marginBottom: 12 },
  guruName: { fontSize: 16, fontWeight: "bold", marginBottom: 4 },
  guruSchedule: { fontSize: 12, color: "#888", marginBottom: 12 },
  button: { backgroundColor: "#8CA9FF", paddingVertical: 10, paddingHorizontal: 20, borderRadius: 12, width: "100%", alignItems: "center" },
  buttonText: { color: "white", fontWeight: "600" },
  calendar: { backgroundColor: "white", padding: 20, borderRadius: 16, marginBottom: 24, elevation: 5, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 10 },
  subTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12, color: "#333" },
  daysRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  day: { width: 36, textAlign: "center", fontWeight: "bold", color: "#888" },
  daysGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  dayBox: { width: 36, height: 36, lineHeight: 36, textAlign: "center", backgroundColor: "#f5f5f5", borderRadius: 8 },
  today: { backgroundColor: "#8CA9FF", color: "white", fontWeight: "bold" },
  pengingat: { marginBottom: 40 },
  pengingatItem: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
  bold: { fontWeight: "bold" },
  gray: { color: "#666" },
  waktu: { fontWeight: "600", color: "#8CA9FF" },
});