import SectionTitle from "@/components/SectionTitle";
import TransactionRow from "@/components/Transactions";
import { colors, radius } from "@/constants/theme";
import { sampleExpenses } from "@/lib/mock-data";
import { formatPeso } from "@/lib/money";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ExpensesScreen() {
  const total = sampleExpenses.reduce((s, e) => s + e.amountCentavos, 0);
  const anaShared = sampleExpenses
    .filter((e) => e.paidBy === "Ana" && e.split === "shared")
    .reduce((s, e) => s + e.amountCentavos, 0);
  const miguelShared = sampleExpenses
    .filter((e) => e.paidBy === "Miguel" && e.split === "shared")
    .reduce((s, e) => s + e.amountCentavos, 0);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.eyebrow}>Ana & Miguel</Text>
      <Text style={styles.title}>Expenses</Text>
      <Text style={styles.intro}>
        Log who bought what, who paid, and whether it's shared or personal.
      </Text>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total logged</Text>
          <Text style={styles.statValue}>{formatPeso(total)}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Ana paid (shared)</Text>
          <Text style={styles.statValue}>{formatPeso(anaShared)}</Text>
        </View>
      </View>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Miguel paid (shared)</Text>
          <Text style={styles.statValue}>{formatPeso(miguelShared)}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Entries</Text>
          <Text style={styles.statValue}>{sampleExpenses.length}</Text>
        </View>
      </View>

      <SectionTitle title="All expenses" />
      {sampleExpenses.map((expense) => (
        <TransactionRow key={expense.id} expense={expense} />
      ))}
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
  statsRow: { flexDirection: "row", gap: 12 },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: 16,
    gap: 4,
  },
  statLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  statValue: { color: colors.ink, fontSize: 20, fontWeight: "800" },
});
