// app/landing/.landing.tsx   atau   app/landing/index.tsx
import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, } from "react-native";
import { useRouter } from "expo-router";

export default function LandingPage() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Sistem Bimbingan Konseling</Text>
        <Text style={styles.heroSubtitle}>Dapat membantu siswa</Text>
        <Text style={styles.heroDesc}>
          Platform BK berbasis digital yang Dapat meringankan Beban siswa.
        </Text>
        <TouchableOpacity
          style={styles.primaryButton} onPress={() => router.push("/login")} activeOpacity={0.8}>
          <Text style={styles.primaryButtonText}>Coba sekarang!</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Guru BK Kami</Text>
        <Text style={styles.sectionDesc}>Guru Profesional</Text>
        <View style={styles.grid2}>
          {[
            { name: "Bu Ika Rafika", text: "Fokus konseling belajar.", img: require("../../assets/images/guru1.jpg") },
            { name: "Bu Nadya Afriliani", text: "Ahli konseling pribadi & emosi.", img: require("../../assets/images/guru2.jpg") },
            { name: "Bu Kasandra Fitriani", text: "Mendampingi masalah sosial.", img: require("../../assets/images/guru3.jpg") },
            { name: "Bu Heni Siswati", text: "Mengembangkan potensi siswa.", img: require("../../assets/images/guru4.jpg") },
          ].map((item, i) => (
            <View key={i} style={styles.card}>
              <Image source={item.img} style={styles.avatar} resizeMode="cover" />
              <Text style={styles.cardName}>{item.name}</Text>
              <Text style={styles.cardText}>{item.text}</Text>
              <TouchableOpacity style={styles.smallButton} activeOpacity={0.7}>
                <Text style={styles.smallButtonText}>Konsultasi</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Fitur Utama</Text>
        <Text style={styles.sectionDesc}>Banyak fitur yang Menguntungkan.</Text>
        <View style={styles.grid2}>
          {[
            { title: "Manajemen Jadwal", desc: "Atur waktu konsultasi lebih mudah." },
            { title: "Pilih Guru BK", desc: "Siswa bebas memilih pendamping." },
            { title: "Riwayat", desc: "Catatan otomatis, aman & rapi." },
            { title: "Notifikasi", desc: "Pemberitahuan real-time." },
            { title: "Dashboard Admin", desc: "Kelola data lebih efisien." },
            { title: "Kategori Layanan", desc: "Pribadi, sosial, belajar, keluarga." },
          ].map((item, i) => (
            <View key={i} style={styles.featureCard}>
              <Text style={styles.featureTitle}>{item.title}</Text>
              <Text style={styles.featureDesc}>{item.desc}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tentang Sistem Ini</Text>
        <Text style={styles.aboutText}>
          Sistem BK dapat mempermudah layanan konseling,
          membuat proses lebih teratur, efektif, dan modern.
        </Text>
      </View>

      {/* WHY CHOOSE */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Kenapa Memilih Sistem Ini?</Text>

        <View style={styles.grid2}>
          {[
            "Mengurangi antrian manual",
            "Data aman & terstruktur",
            "Dashboard mudah digunakan",
            "Proses penjadwalan cepat",
            "UI modern & friendly",
            "Cocok berbagai sekolah",
          ].map((text, i) => (
            <View key={i} style={styles.chooseCard}>
              <Text style={styles.chooseText}>✓ {text}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.footer}>© 2025 Sistem BK — PrisamSetyani</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffffff",
  },

  hero: {
    padding: 30,
    alignItems: "center",
    backgroundColor: "#e8edf6ff",
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    marginBottom: 25,
  },
  heroTitle: {
    fontSize: 30,
    fontWeight: "800",
    color: "#444",
    textAlign: "center",
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 19,
    color: "#8FABD4",
    marginBottom: 15,
    fontWeight: "600",
  },
  heroDesc: {
    textAlign: "center",
    color: "#666",
    lineHeight: 22,
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  primaryButton: {
    backgroundColor: "#8FABD4",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  primaryButtonText: {
    color: "white",
    fontWeight: "700",
    fontSize: 17,
  },

  section: { paddingHorizontal: 20, paddingVertical: 10, alignItems: "center" },
  sectionTitle: { fontSize: 26, fontWeight: "bold", color: "#444", marginBottom: 8 },
  sectionDesc: { color: "#777", textAlign: "center", marginBottom: 15 },

  grid2: {
    width: "100%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#f8fbff",
    padding: 18,
    borderRadius: 28,
    marginVertical: 10,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#D0E0FF",
    elevation: 4,
  },
  avatar: { width: 90, height: 90, borderRadius: 45, marginBottom: 12 },
  cardName: { color: "#8FABD4", fontWeight: "bold", fontSize: 15 },
  cardText: { textAlign: "center", color: "#666", fontSize: 13, marginVertical: 6 },

  smallButton: {
    marginTop: 12,
    backgroundColor: "#8FABD4",
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
  },
  smallButtonText: { color: "white", fontWeight: "600", fontSize: 13 },

  featureCard: {
    width: "48%",
    backgroundColor: "#E8F8FF",
    padding: 18,
    borderRadius: 25,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#BEEAFF",
  },
  featureTitle: { color: "#5BB9F0", fontWeight: "bold", fontSize: 16 },
  featureDesc: { marginTop: 6, color: "#555", fontSize: 13 },

  aboutText: {
    marginTop: 10,
    color: "#666",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 15,
  },

  chooseCard: {
    width: "48%",
    backgroundColor: "#e0eafaff",
    padding: 18,
    borderRadius: 25,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#a4bde4ff",
  },
  chooseText: { textAlign: "center", color: "#5A7DCB", fontWeight: "600" },

  footer: {
    textAlign: "center",
    paddingVertical: 30,
    color: "#aaa",
    fontSize: 13,
  },
});