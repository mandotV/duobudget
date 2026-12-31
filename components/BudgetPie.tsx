import { colors, pieColors } from "@/constants/theme";
import { formatPeso, percent } from "@/lib/money";
import type { Expense } from "@/lib/types";
import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Svg, { Path } from "react-native-svg";

interface BudgetPieProps {
  expenses: Expense[];
  monthName: string;
  totalIncomeCentavos: number;
  remainingCentavos: number;
}

interface SliceData {
  category: string;
  amountCentavos: number;
  percentage: number;
  color: string;
  path: string;
}

const SIZE = 300;
const CENTER = SIZE / 2;
const OUTER = 118;
const INNER = 74;

function point(radius: number, angle: number): [number, number] {
  return [CENTER + radius * Math.cos(angle), CENTER + radius * Math.sin(angle)];
}

function donutPath(startAngle: number, endAngle: number): string {
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
  const [x1, y1] = point(OUTER, startAngle);
  const [x2, y2] = point(OUTER, endAngle);
  const [x3, y3] = point(INNER, endAngle);
  const [x4, y4] = point(INNER, startAngle);

  return [
    `M ${x1} ${y1}`,
    `A ${OUTER} ${OUTER} 0 ${largeArc} 1 ${x2} ${y2}`,
    `L ${x3} ${y3}`,
    `A ${INNER} ${INNER} 0 ${largeArc} 0 ${x4} ${y4}`,
    "Z",
  ].join(" ");
}

export default function BudgetPie({
  expenses,
  monthName,
  totalIncomeCentavos,
  remainingCentavos,
}: BudgetPieProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const slices = useMemo<SliceData[]>(() => {
    const totals = new Map<string, number>();

    for (const expense of expenses) {
      totals.set(
        expense.category,
        (totals.get(expense.category) ?? 0) + expense.amountCentavos,
      );
    }

    const entries = [...totals.entries()].sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((sum, [, amount]) => sum + amount, 0) || 1;

    let angle = -Math.PI / 2;

    return entries.map(([category, amountCentavos], index) => {
      const sweep = (amountCentavos / total) * Math.PI * 2;
      const start = angle;
      const end = angle + sweep;
      angle = end;

      return {
        category,
        amountCentavos,
        percentage: percent(amountCentavos, total),
        color: pieColors[index % pieColors.length],
        path: donutPath(start, end),
      };
    });
  }, [expenses]);

  const selected = selectedIndex === null ? null : slices[selectedIndex];

  return (
    <View style={styles.container}>
      <View style={styles.chartWrap}>
        <Svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          {slices.map((slice, index) => (
            <Path
              key={slice.category}
              d={slice.path}
              fill={slice.color}
              stroke={colors.background}
              strokeWidth={selectedIndex === index ? 4 : 2}
              opacity={
                selectedIndex === null || selectedIndex === index ? 1 : 0.3
              }
              onPress={() => setSelectedIndex(index)}
            />
          ))}
        </Svg>

        <View style={styles.center} pointerEvents="none">
          <Text style={styles.centerMonth} numberOfLines={1}>
            {selected ? selected.category : monthName}
          </Text>
          <Text style={styles.centerAmount} numberOfLines={1}>
            {formatPeso(selected ? selected.amountCentavos : remainingCentavos)}
          </Text>
          <Text style={styles.centerSub}>
            {selected
              ? `${selected.percentage}% of spending`
              : `left of ${formatPeso(totalIncomeCentavos)} income`}
          </Text>
        </View>
      </View>

      <View style={styles.legend}>
        {slices.map((slice, index) => (
          <Pressable
            key={slice.category}
            style={[
              styles.legendRow,
              selectedIndex === index && styles.legendRowActive,
            ]}
            onPress={() => setSelectedIndex(index)}
            onLongPress={() => setSelectedIndex(null)}
          >
            <View style={[styles.dot, { backgroundColor: slice.color }]} />
            <Text style={styles.legendName}>{slice.category}</Text>
            <Text style={styles.legendValue}>
              {formatPeso(slice.amountCentavos)} · {slice.percentage}%
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.hint}>Tap a slice or a category to inspect it.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", gap: 14 },
  chartWrap: {
    width: SIZE,
    height: SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  center: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  centerMonth: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "800",
    textAlign: "center",
  },
  centerAmount: {
    color: colors.ink,
    fontSize: 21,
    fontWeight: "800",
    textAlign: "center",
    marginTop: 2,
  },
  centerSub: {
    color: colors.muted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 2,
  },
  legend: { alignSelf: "stretch", gap: 4 },
  legendRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
  },
  legendRowActive: { backgroundColor: colors.card },
  dot: { width: 13, height: 13, borderRadius: 4 },
  legendName: { color: colors.ink, fontWeight: "700", flex: 1 },
  legendValue: { color: colors.muted, fontWeight: "600" },
  hint: { color: colors.muted, fontSize: 13 },
});
