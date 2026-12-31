export const colors = {
  background: "#E7E9EC",
  card: "#FFFFFF",
  ink: "#080808",
  muted: "#595853",
  line: "#DCDFE3",
  accent: "#90D31F",
  onAccent: "#080808",
  olive: "#94996A",
  rust: "#B25336",
  heroText: "#F5F5F2",
  heroSub: "#B8B8B0",
  heroTile: "#222222",
} as const;

export const pieColors = [
  "#90D31F",
  "#080808",
  "#94996A",
  "#B25336",
  "#C9CFD6",
  "#6B7A3A",
  "#D8B24A",
  "#8A8F98",
] as const;

export const radius = {
  card: 24,
  hero: 28,
  pill: 999,
} as const;

export const spacing = {
  screen: 20,
  card: 20,
  gap: 16,
} as const;

export const shadow = {
  shadowColor: "#080808",
  shadowOpacity: 0.14,
  shadowRadius: 16,
  shadowOffset: { width: 0, height: 8 },
  elevation: 5,
} as const;
