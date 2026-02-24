import React from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Selamat datang,</Text>
            <Text style={styles.name}>Gloria!</Text>
          </View>

          <View style={styles.headerIcons}>
            <Text style={styles.icon}>⚡</Text>
            <Text style={styles.icon}>🔔</Text>
          </View>
        </View>

        {/* Main Card */}
        <View style={styles.mainCard}>
          {/* Image placeholder */}
          <View style={styles.cardImagePlaceholder} />

          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>Dasar Keuangan Bisnis</Text>

            <Text style={styles.cardDesc}>
              Sukses butuh perjuangan, jangan sendirian. Rina siap menemani,
              ayo lanjutkan belajar!
            </Text>

            <View style={styles.cardFooter}>
              <Text style={styles.cardButtonText}>Lanjut Belajar</Text>
              <View style={styles.playButton}>
                <Text style={{ color: "white" }}>▶</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: "#4F7DF3" }]}>
            <Text style={styles.statNumber}>1000</Text>
            <Text style={styles.statLabel}>Total Poin</Text>
          </View>

          <View style={[styles.statBox, { backgroundColor: "#F0445A" }]}>
            <Text style={styles.statNumber}>200</Text>
            <Text style={styles.statLabel}>Koin</Text>
          </View>
        </View>

        {/* Services */}
        <Text style={styles.sectionTitle}>Layanan Bisnis</Text>

        <View style={styles.serviceRow}>
          <View style={styles.serviceCard}>
            <View style={styles.serviceImage} />
            <Text style={styles.serviceText}>Chat Elve</Text>
          </View>

          <View style={styles.serviceCard}>
            <View style={styles.serviceImage} />
            <Text style={styles.serviceText}>Track Keuangan</Text>
          </View>
        </View>

        {/* Special */}
        <Text style={styles.sectionTitle}>Special Untuk Kamu</Text>

        <View style={styles.specialCard}>
          <View style={styles.specialImage} />

          <View style={{ flex: 1 }}>
            <Text style={styles.specialSmall}>
              Kumpulkan XP dan dapatkan hadiah!
            </Text>

            <Text style={styles.specialTitle}>
              Ikuti Tantangan{"\n"}Mingguan
            </Text>

            <TouchableOpacity style={styles.specialButton}>
              <Text style={{ color: "white" }}>Klik Di sini</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F2F3F7",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 10,
  },

  welcome: {
    fontSize: 20,
    color: "#666",
    fontWeight: "600",
  },

  name: {
    fontSize: 20,
    color: "#999",
  },

  headerIcons: {
    flexDirection: "row",
    gap: 12,
  },

  icon: {
    fontSize: 18,
  },

  mainCard: {
    margin: 20,
    backgroundColor: "#C1121F",
    borderRadius: 20,
    padding: 15,
    flexDirection: "row",
    elevation: 5,
  },

  cardImagePlaceholder: {
    width: 90,
    height: 120,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 12,
    marginRight: 12,
  },

  cardTitle: {
    color: "white",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 6,
  },

  cardDesc: {
    color: "white",
    fontSize: 13,
    opacity: 0.9,
  },

  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    marginTop: 10,
  },

  cardButtonText: {
    color: "white",
    marginRight: 10,
  },

  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 15,
  },

  statBox: {
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 15,
  },

  statNumber: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },

  statLabel: {
    color: "white",
    fontSize: 12,
    opacity: 0.9,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#555",
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  serviceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 20,
  },

  serviceCard: {
    width: "48%",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    elevation: 3,
  },

  serviceImage: {
    width: 60,
    height: 60,
    backgroundColor: "#EEE",
    borderRadius: 12,
    marginBottom: 10,
  },

  serviceText: {
    color: "#555",
  },

  specialCard: {
    marginHorizontal: 20,
    backgroundColor: "#F5A3A3",
    borderRadius: 20,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
  },

  specialImage: {
    width: 80,
    height: 80,
    backgroundColor: "rgba(255,255,255,0.4)",
    borderRadius: 12,
    marginRight: 12,
  },

  specialSmall: {
    fontSize: 12,
    color: "#7A1A1A",
  },

  specialTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#7A1A1A",
    marginVertical: 5,
  },

  specialButton: {
    backgroundColor: "#C1121F",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    alignSelf: "flex-start",
  },
});
