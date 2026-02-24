import { router } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function EducationTopic() {
  const [selected, setSelected] = useState<string[]>([]);

  const topics = [
    "Kelola Keuangan",
    "Akses Modal",
    "Investasi",
    "Tabungan",
    "Kelola Arus Kas",
    "Perencanaan Pajak",
    "Asuransi Bisnis",
    "Menyusun Anggaran Bisnis",
    "Perencanaan Ekspansi",
    "Pemasaran Konten",
    "Strategi KOL",
    "Pemasaran Digital",
  ];

  const toggleSelect = (item: string) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item));
    } else {
      if (selected.length < 3) {
        setSelected([...selected, item]);
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.question}>
        Apa jenis topik edukasi yang paling Anda butuhkan?
      </Text>

      <Text style={styles.sub}>Pilih {selected.length}/3</Text>

      {/* Scrollable Grid */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.grid}>
          {topics.map((item) => {
            const active = selected.includes(item);

            return (
              <TouchableOpacity
                key={item}
                style={[styles.card, active && styles.cardActive]}
                onPress={() => toggleSelect(item)}
              >
                <Text
                  style={[
                    styles.cardText,
                    active && { color: "#fff", fontWeight: "700" },
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* Continue Button */}
      <TouchableOpacity
        style={[
          styles.continueButton,
          selected.length === 0 && { opacity: 0.5 },
        ]}
        disabled={selected.length === 0}
        onPress={() => router.push("/congrats")}
      >
        <Text style={styles.continueText}>Lanjut</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E5E5E5",
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  question: {
    fontSize: 18,
    color: "#666",
    textAlign: "center",
    marginBottom: 5,
  },

  sub: {
    textAlign: "center",
    color: "#999",
    marginBottom: 15,
  },

  scrollContent: {
    paddingBottom: 120,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    height: 110,
    backgroundColor: "#F4F4F4",
    borderRadius: 18,
    marginBottom: 15,
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    elevation: 2,
  },

  cardActive: {
    backgroundColor: "#C1121F",
  },

  cardText: {
    fontSize: 14,
    color: "#444",
    textAlign: "center",
  },

  continueButton: {
    position: "absolute",
    bottom: 30,
    alignSelf: "center",
    width: "90%",
    height: 55,
    backgroundColor: "#C1121F",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },

  continueText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});