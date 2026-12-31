import { colors, radius } from "@/constants/theme";
import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export const Card = ({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) => (
  <View style={s.card}>
    {title && <Text style={s.h2}>{title}</Text>}
    {children}
  </View>
);

export const Row = ({
  title,
  sub,
  value,
}: {
  title: string;
  sub: string;
  value: string;
}) => (
  <View style={s.row}>
    <View style={{ flex: 1 }}>
      <Text style={s.bold}>{title}</Text>
      <Text style={s.sub}>{sub}</Text>
    </View>
    <Text style={s.bold}>{value}</Text>
  </View>
);

export const Stats = ({ items }: { items: [string, string][] }) => (
  <View style={s.stats}>
    {items.map(([label, value]) => (
      <View key={label} style={s.stat}>
        <Text style={s.sub}>{label}</Text>
        <Text style={s.big} numberOfLines={1} adjustsFontSizeToFit>
          {value}
        </Text>
      </View>
    ))}
  </View>
);

export const Bar = ({ fraction }: { fraction: number }) => (
  <View style={s.track}>
    <View
      style={[
        s.fill,
        { width: `${Math.min(100, Math.max(0, fraction * 100))}%` },
      ]}
    />
  </View>
);

export const Columns = ({
  data,
}: {
  data: { label: string; value: number }[];
}) => {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <View style={s.columns}>
      {data.map((d) => (
        <View
          key={d.label}
          style={s.column}
          accessible
          accessibilityLabel={`${d.label}: ${Math.round(d.value)} pesos`}
        >
          <View style={[s.columnBar, { height: 4 + (d.value / max) * 110 }]} />
          <Text style={s.sub}>{d.label}</Text>
        </View>
      ))}
    </View>
  );
};

export const Chip = ({
  label,
  on,
  onPress,
}: {
  label: string;
  on: boolean;
  onPress: () => void;
}) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityState={{ selected: on }}
    style={[s.chip, on && s.chipOn]}
  >
    <Text style={[s.chipText, on && { color: colors.accent }]}>{label}</Text>
  </Pressable>
);

export const s = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.card,
    padding: 18,
    gap: 12,
  },
  h1: {
    color: colors.ink,
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -1,
  },
  h2: {
    color: colors.ink,
    fontSize: 19,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
  big: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  bold: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: "700",
  },
  sub: {
    color: colors.muted,
    fontSize: 13,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  stats: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  stat: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 14,
    flexGrow: 1,
    flexBasis: "45%",
  },
  track: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.line,
    overflow: "hidden",
  },
  fill: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.accent,
  },
  columns: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
  },
  column: {
    flex: 1,
    alignItems: "center",
    gap: 6,
  },
  columnBar: {
    width: "100%",
    borderRadius: 8,
    backgroundColor: colors.accent,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
  },
  chipOn: {
    backgroundColor: colors.ink,
  },
  chipText: {
    color: colors.muted,
    fontWeight: "700",
    fontSize: 13,
  },
  input: {
    backgroundColor: colors.background,
    color: colors.ink,
    borderRadius: 14,
    padding: 13,
    fontSize: 15,
  },
});
