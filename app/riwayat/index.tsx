import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function RiwayatSiswa() {
  const router = useRouter();
  const riwayat = [
    { guru: "Bu Ika Rafika", tanggal: "18 Nov 2025", waktu: "08:30", catatan: "Masalah nilai" },
    { guru: "Bu Heni", tanggal: "20 Nov 2025", waktu: "10:00", catatan: "Masalah kelas" },
    { guru: "Bu Kasandra", tanggal: "22 Nov 2025", waktu: "13:00", catatan: "Masalah pertemanan" },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerText} onPress={() => router.back()}>{"< Kembali"}</Text>
        <Text style={styles.headerTitle}>Riwayat</Text>
      </View>

      <ScrollView style={styles.main}>
        {riwayat.map((r, i) => (
          <View key={i} style={styles.card}>
            <Text style={styles.guru}>{r.guru}</Text>
            <Text style={styles.date}>{r.tanggal} | {r.waktu}</Text>
            <Text style={styles.note}>Catatan: {r.catatan}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor:"#F7F9FF" },
  header: { flexDirection:"row", alignItems:"center", padding:16, backgroundColor:"white" },
  headerText: { color:"#8CA9FF", fontWeight:"bold" },
  headerTitle: { flex:1, textAlign:"center", fontWeight:"bold", fontSize:18 },
  main: { padding:16 },
  card: { backgroundColor:"white", padding:16, borderRadius:12, marginBottom:12 },
  guru: { fontWeight:"bold", fontSize:16 },
  date: { color:"gray", fontSize:12, marginBottom:4 },
  note: { fontSize:14 }
});
