import { colors } from "@/constants/theme";
import { formatPeso } from "@/lib/money";
import type { Expense } from "@/lib/types";
import { StyleSheet, Text, View } from "react-native";

function splitLabel(split: Expense["split"]): string {
  if (split === "shared") return "Shared 50/50";
  if (split === "ana-personal") return "Ana's personal";
  return "Miguel's personal";
}

interface TransactionRowProps {
  expense: Expense;
}

export default function TransactionRow({ expense }: TransactionRowProps) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <Text style={styles.title}>{expense.title}</Text>
        <Text style={styles.meta}>
          {expense.category} · {expense.paidBy} · {splitLabel(expense.split)} ·{" "}
          {expense.account}
        </Text>
      </View>
      <Text style={styles.amount}>
        {formatPeso(expense.amountCentavos, true)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 16,
  },
  left: { flex: 1 },
  title: { color: colors.ink, fontWeight: "700", fontSize: 15 },
  meta: { color: colors.muted, marginTop: 3, fontSize: 13 },
  amount: { color: colors.ink, fontWeight: "800" },
});
