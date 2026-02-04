import { useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";

const RECOMMENDATIONS = [
  {
    type: "Book",
    title: "Digital Minimalism",
    description: "A guide to reclaiming focus and curating your online life.",
  },
  {
    type: "Movie",
    title: "The Social Dilemma",
    description: "A documentary about the business of attention.",
  },
  {
    type: "Podcast",
    title: "Deep Questions with Cal Newport",
    description: "Conversations about deep work and intentional tech use.",
  },
  {
    type: "Documentary",
    title: "Minimalism: A Documentary About the Important Things",
    description: "Explores how to focus on what truly matters.",
  },
  {
    type: "Reading",
    title: "How to Break Up with Your Phone",
    description: "A 30-day plan to take back control of your screen time.",
  },
];

const SOCIAL_APPS = [
  { id: "instagram", label: "Instagram" },
  { id: "tiktok", label: "TikTok" },
  { id: "youtube", label: "YouTube" },
  { id: "snapchat", label: "Snapchat" },
  { id: "x", label: "X / Twitter" },
];

const GOAL_MINUTES = 90;

const formatMinutes = (minutes) => {
  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;
  return `${hours}h ${remaining}m`;
};

export default function App() {
  const [usage, setUsage] = useState(() =>
    SOCIAL_APPS.reduce((acc, app) => ({ ...acc, [app.id]: 0 }), {})
  );

  const totalMinutes = useMemo(
    () => Object.values(usage).reduce((sum, value) => sum + value, 0),
    [usage]
  );

  const nudges = useMemo(() => {
    if (totalMinutes === 0) {
      return "Log your first session to see personalized nudges.";
    }
    if (totalMinutes < GOAL_MINUTES) {
      return "Nice work! You are under your daily goal.";
    }
    if (totalMinutes < GOAL_MINUTES * 1.5) {
      return "You are trending higher than your goal. Consider a short break.";
    }
    return "You are well over your goal. Try a screen-free activity next.";
  }, [totalMinutes]);

  const handleAddMinutes = (appId, delta) => {
    setUsage((prev) => ({
      ...prev,
      [appId]: Math.max(0, prev[appId] + delta),
    }));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Social Time Compass</Text>
        <Text style={styles.subtitle}>
          Track time on social media, set goals, and discover healthier swaps.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Today&apos;s Total</Text>
          <Text style={styles.total}>{formatMinutes(totalMinutes)}</Text>
          <Text style={styles.goalText}>Daily goal: {formatMinutes(GOAL_MINUTES)}</Text>
          <View style={styles.nudgeBox}>
            <Text style={styles.nudgeText}>{nudges}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Log your sessions</Text>
          {SOCIAL_APPS.map((app) => (
            <View key={app.id} style={styles.row}>
              <View>
                <Text style={styles.appName}>{app.label}</Text>
                <Text style={styles.appMinutes}>{formatMinutes(usage[app.id])}</Text>
              </View>
              <View style={styles.buttons}>
                <TouchableOpacity
                  style={styles.button}
                  onPress={() => handleAddMinutes(app.id, -15)}
                >
                  <Text style={styles.buttonText}>-15m</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.button, styles.primaryButton]}
                  onPress={() => handleAddMinutes(app.id, 15)}
                >
                  <Text style={[styles.buttonText, styles.primaryButtonText]}>+15m</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Swap ideas</Text>
          <Text style={styles.sectionSubtitle}>
            Try one of these recommendations the next time you feel the scroll urge.
          </Text>
          {RECOMMENDATIONS.map((item) => (
            <View key={item.title} style={styles.recommendationCard}>
              <Text style={styles.recommendationType}>{item.type}</Text>
              <Text style={styles.recommendationTitle}>{item.title}</Text>
              <Text style={styles.recommendationDescription}>{item.description}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f5f2",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2b2b2b",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#5c5c5c",
  },
  card: {
    marginTop: 20,
    padding: 20,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#444444",
  },
  total: {
    marginTop: 10,
    fontSize: 32,
    fontWeight: "700",
    color: "#1b6ca8",
  },
  goalText: {
    marginTop: 4,
    fontSize: 13,
    color: "#7a7a7a",
  },
  nudgeBox: {
    marginTop: 16,
    backgroundColor: "#eef6ff",
    padding: 12,
    borderRadius: 12,
  },
  nudgeText: {
    color: "#215a9c",
    fontSize: 13,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2b2b2b",
  },
  sectionSubtitle: {
    marginTop: 6,
    fontSize: 13,
    color: "#6a6a6a",
  },
  row: {
    marginTop: 16,
    padding: 16,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  appName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2c2c2c",
  },
  appMinutes: {
    marginTop: 4,
    fontSize: 13,
    color: "#7a7a7a",
  },
  buttons: {
    flexDirection: "row",
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#d0d0d0",
    marginLeft: 8,
  },
  buttonText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#5a5a5a",
  },
  primaryButton: {
    backgroundColor: "#1b6ca8",
    borderColor: "#1b6ca8",
  },
  primaryButtonText: {
    color: "#ffffff",
  },
  recommendationCard: {
    marginTop: 14,
    padding: 16,
    backgroundColor: "#ffffff",
    borderRadius: 14,
  },
  recommendationType: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1b6ca8",
    textTransform: "uppercase",
  },
  recommendationTitle: {
    marginTop: 6,
    fontSize: 15,
    fontWeight: "600",
    color: "#2c2c2c",
  },
  recommendationDescription: {
    marginTop: 4,
    fontSize: 13,
    color: "#6f6f6f",
  },
});
