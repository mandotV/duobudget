import BudgetPie from "@/components/BudgetPie";
import SectionTitle from "@/components/SectionTitle";
import TransactionRow from "@/components/Transactions";
import { colors, radius } from "@/constants/theme";
import { sampleExpenses, sampleIncome } from "@/lib/mock-data";
import { formatPeso } from "@/lib/money";
import { ScrollView, StyleSheet, Text, View } from "react-native";

function monthName(): string {
  return new Date().toLocaleDateString("en-PH", { month: "long" });
}

function greetingDate(): string {
  return new Date()
    .toLocaleDateString("en-PH", {
      weekday: "long",
      day: "numeric",
      month: "long",
    })
    .toUpperCase();
}

export default function DashboardScreen() {
  const totalIncome = sampleIncome.reduce((s, i) => s + i.amountCentavos, 0);
  const totalSpent = sampleExpenses.reduce((s, e) => s + e.amountCentavos, 0);
  const remaining = totalIncome - totalSpent;

  // Last 6 months spending (sample data only has this month filled)
  const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
    (label, idx, arr) => ({
      label,
      amount: idx === arr.length - 1 ? totalSpent : 0,
      isCurrent: idx === arr.length - 1,
    }),
  );
  const maxMonth = Math.max(...months.map((m) => m.amount), 1);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Greeting */}
      <View style={styles.greeting}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>
        <View style={styles.greetingText}>
          <Text style={styles.eyebrow}>{greetingDate()}</Text>
          <Text style={styles.title}>Hi, Ana</Text>
          <Text style={styles.subtitle}>Here's {monthName()} at a glance.</Text>
        </View>
      </View>

      <SectionTitle title="This is Overall Gasto" />

      <BudgetPie
        expenses={sampleExpenses}
        monthName={monthName()}
        totalIncomeCentavos={totalIncome}
        remainingCentavos={remaining}
      />

      {/* Spending by month */}
      <SectionTitle title="Spending by month" />
      <View style={styles.card}>
        <View style={styles.bars}>
          {months.map((m) => (
            <View key={m.label} style={styles.barColumn}>
              {m.isCurrent && m.amount > 0 ? (
                <Text style={styles.barValue}>{formatPeso(m.amount)}</Text>
              ) : (
                <Text style={styles.barValue}> </Text>
              )}
              <View
                style={[
                  styles.bar,
                  {
                    height: Math.max(6, (m.amount / maxMonth) * 130),
                    backgroundColor: m.isCurrent ? colors.accent : colors.line,
                  },
                ]}
              />
              <Text style={styles.barLabel}>{m.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Recent expenses */}
      <SectionTitle
        title="Recent expenses"
        subtitle="Tap edit later — forms come next milestone."
      />
      {sampleExpenses.slice(0, 5).map((expense) => (
        <TransactionRow key={expense.id} expense={expense} />
      ))}

      <View style={{ height: 90 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, paddingTop: 120, gap: 14 },
  greeting: { flexDirection: "row", alignItems: "center", gap: 14 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: colors.onAccent, fontWeight: "800", fontSize: 20 },
  greetingText: { flex: 1, gap: 2 },
  eyebrow: {
    color: colors.accent,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.4,
  },
  title: {
    color: colors.ink,
    fontSize: 32,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  subtitle: { color: colors.muted, fontSize: 13, lineHeight: 18 },

  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: 20,
  },
  bars: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    height: 170,
  },
  barColumn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 6,
  },
  barValue: { color: colors.ink, fontSize: 11, fontWeight: "800" },
  bar: {
    width: 30,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  barLabel: { color: colors.muted, fontSize: 12, fontWeight: "600" },
});
