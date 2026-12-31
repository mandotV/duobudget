import SectionTitle from "@/components/SectionTitle";
import { colors, radius } from "@/constants/theme";
import { sampleIncome, sampleInvestments } from "@/lib/mock-data";
import { formatPeso } from "@/lib/money";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function IncomeScreen() {
  const totalIncome = sampleIncome.reduce((s, i) => s + i.amountCentavos, 0);
  const anaIncome = sampleIncome
    .filter((i) => i.receivedBy === "Ana")
    .reduce((s, i) => s + i.amountCentavos, 0);
  const miguelIncome = sampleIncome
    .filter((i) => i.receivedBy === "Miguel")
    .reduce((s, i) => s + i.amountCentavos, 0);

  const invested = sampleInvestments.reduce(
    (s, v) => s + v.investedCentavos,
    0,
  );
  const current = sampleInvestments.reduce((s, v) => s + v.currentCentavos, 0);
  const gain = current - invested;
  const gainPct = invested > 0 ? ((gain / invested) * 100).toFixed(1) : "0.0";

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.eyebrow}>Money in</Text>
      <Text style={styles.title}>Income & investments</Text>
      <Text style={styles.intro}>
        Salaries and other money coming in — plus your portfolio in the same
        place.
      </Text>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Income logged</Text>
          <Text style={styles.statValue}>{formatPeso(totalIncome)}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Entries</Text>
          <Text style={styles.statValue}>{sampleIncome.length}</Text>
        </View>
      </View>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Ana's income</Text>
          <Text style={styles.statValue}>{formatPeso(anaIncome)}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Miguel's income</Text>
          <Text style={styles.statValue}>{formatPeso(miguelIncome)}</Text>
        </View>
      </View>

      <SectionTitle title="All income" />
      {sampleIncome.map((income) => (
        <View key={income.id} style={styles.card}>
          <View style={styles.rowBetween}>
            <Text style={styles.cardTitle}>{income.source}</Text>
            <Text style={styles.amount}>
              {formatPeso(income.amountCentavos, true)}
            </Text>
          </View>
          <Text style={styles.meta}>
            {income.receivedBy} ·{" "}
            {new Date(`${income.date}T00:00:00`).toLocaleDateString("en-PH", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </Text>
        </View>
      ))}

      {/* Investments section */}
      <View style={styles.divider} />
      <SectionTitle
        title="Investments"
        subtitle="PSE stocks, UITFs, MP2 and crypto — update prices when you like."
      />

      <View style={styles.portfolioCard}>
        <Text style={styles.portfolioTitle}>Portfolio summary</Text>
        <Text style={styles.portfolioText}>
          Invested {formatPeso(invested)} → now worth {formatPeso(current)} (
          {gain >= 0 ? "+" : ""}
          {formatPeso(gain)}, {gainPct}%)
        </Text>
        <Text style={styles.meta}>
          Update the current value on any holding whenever you check prices.
        </Text>
      </View>

      {sampleInvestments.map((item) => {
        const itemGain = item.currentCentavos - item.investedCentavos;
        return (
          <View key={item.id} style={styles.card}>
            <View style={styles.rowBetween}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text
                style={[styles.amount, itemGain < 0 && styles.amountNegative]}
              >
                {formatPeso(item.currentCentavos, true)}
              </Text>
            </View>
            <Text style={styles.meta}>
              {item.kind} · invested {formatPeso(item.investedCentavos, true)} ·{" "}
              {itemGain >= 0 ? "+" : ""}
              {formatPeso(itemGain, true)}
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
    fontSize: 32,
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
  statValue: { color: colors.ink, fontSize: 19, fontWeight: "800" },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: 16,
    gap: 4,
  },
  portfolioCard: {
    backgroundColor: colors.ink,
    borderRadius: 28,
    padding: 20,
    gap: 6,
  },
  portfolioTitle: {
    color: colors.accent,
    fontWeight: "800",
    fontSize: 13,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  portfolioText: {
    color: colors.heroText,
    fontSize: 17,
    fontWeight: "800",
    lineHeight: 23,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  cardTitle: { color: colors.ink, fontWeight: "700", flex: 1 },
  amount: { color: colors.ink, fontWeight: "800" },
  amountNegative: { color: colors.rust },
  meta: { color: colors.muted, fontSize: 13 },
  divider: {
    height: 2,
    backgroundColor: colors.line,
    marginTop: 18,
    borderRadius: 999,
  },
});
