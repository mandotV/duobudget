import SectionTitle from "@/components/SectionTitle";
import { colors, radius } from "@/constants/theme";
import { sampleGoals } from "@/lib/mock-data";
import { formatPeso, percent } from "@/lib/money";
import type { Goal } from "@/lib/types";
import { ScrollView, StyleSheet, Text, View } from "react-native";

function monthlyToSave(goal: Goal): string {
  const remaining = Math.max(0, goal.targetCentavos - goal.savedCentavos);
  if (remaining === 0) return "Fully funded";

  const due = new Date(`${goal.dueDate}T00:00:00`);
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const months = Math.max(
    1,
    (due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24 * 30.44),
  );
  return `${formatPeso(Math.ceil(remaining / months))}/month`;
}

export default function SavingsScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.eyebrow}>Goals & sinking funds</Text>
      <Text style={styles.title}>Savings</Text>
      <Text style={styles.intro}>
        Goals and sinking funds — the app works out how much to set aside each
        month.
      </Text>

      <SectionTitle title="Goals & sinking funds" />
      {sampleGoals.map((goal) => {
        const pct = Math.min(
          100,
          percent(goal.savedCentavos, goal.targetCentavos),
        );
        return (
          <View key={goal.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.goalTitle}>{goal.title}</Text>
              <Text style={styles.badge}>{goal.kind}</Text>
            </View>
            <Text style={styles.meta}>
              {formatPeso(goal.savedCentavos)} of{" "}
              {formatPeso(goal.targetCentavos)} · save {monthlyToSave(goal)}
            </Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${pct}%` }]} />
            </View>
            <Text style={styles.due}>
              Needed by{" "}
              {new Date(`${goal.dueDate}T00:00:00`).toLocaleDateString(
                "en-PH",
                { day: "numeric", month: "short", year: "numeric" },
              )}{" "}
              · {pct}%
            </Text>
          </View>
        );
      })}
      <View style={{ height: 90 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 120, gap: 12 },
  eyebrow: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.4,
    textTransform: "uppercase",
  },
  title: {
    color: colors.ink,
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  intro: { color: colors.muted, fontSize: 15, lineHeight: 21, marginBottom: 6 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: 18,
    gap: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  goalTitle: { color: colors.ink, fontWeight: "800", fontSize: 16, flex: 1 },
  badge: {
    backgroundColor: colors.ink,
    color: colors.accent,
    fontSize: 11,
    fontWeight: "800",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    overflow: "hidden",
  },
  meta: { color: colors.muted, fontSize: 13, lineHeight: 18 },
  track: {
    height: 10,
    borderRadius: 999,
    backgroundColor: colors.line,
    overflow: "hidden",
  },
  fill: { height: "100%", backgroundColor: colors.accent, borderRadius: 999 },
  due: { color: colors.muted, fontSize: 12 },
});
