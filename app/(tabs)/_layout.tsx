import { colors, radius, shadow } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs, router, usePathname } from "expo-router";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

type BotNavItem = {
  label: string;
  route: "/" | "/bank-cards";
  icon: IconName;
};

type TopNavItem = {
  label: string;
  route: "/expense" | "/savings" | "/income";
};

const topItems: TopNavItem[] = [
  { label: "Expenses", route: "/expense" },
  { label: "Savings", route: "/savings" },
  { label: "Income", route: "/income" },
];

const bottomLeft: BotNavItem = { label: "", route: "/", icon: "home" };
const bottomRight: BotNavItem = {
  label: "",
  route: "/bank-cards",
  icon: "card-outline",
};

function isActive(pathname: string, route: string): boolean {
  if (route === "/") return pathname === "/" || pathname === "";
  return pathname === route;
}

export default function TabsLayout() {
  const pathname = usePathname();
  const [showAdd, setShowAdd] = useState(false);

  const goBottom = (route: BotNavItem["route"]) => {
    setShowAdd(false);
    router.push(route);
  };

  const goTop = (route: TopNavItem["route"]) => {
    setShowAdd(false);
    router.push(route);
  };

  return (
    <View style={styles.root}>
      {/* Top island navigation */}
      <View style={styles.island} pointerEvents="box-none">
        {topItems.map((item) => {
          const active = isActive(pathname, item.route);
          return (
            <Pressable
              key={item.route}
              onPress={() => goTop(item.route)}
              style={[styles.islandItem, active && styles.islandItemActive]}
            >
              <Text
                style={[styles.islandText, active && styles.islandTextActive]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Tabs
        screenOptions={{ headerShown: false, tabBarStyle: { display: "none" } }}
      >
        <Tabs.Screen name="index" options={{ title: "Dashboard" }} />
        <Tabs.Screen name="expense" options={{ title: "Expenses" }} />
        <Tabs.Screen name="savings" options={{ title: "Savings" }} />
        <Tabs.Screen name="income" options={{ title: "Income" }} />
        <Tabs.Screen name="bank-cards" options={{ title: "Cards" }} />
      </Tabs>

      {/* Bottom floating bar */}
      <View style={styles.bottomBar}>
        <Pressable
          onPress={() => goBottom(bottomLeft.route)}
          style={[
            styles.bottomItem,
            isActive(pathname, bottomLeft.route) && styles.bottomItemActive,
          ]}
        >
          <Ionicons
            name={bottomLeft.icon}
            size={19}
            color={
              isActive(pathname, bottomLeft.route)
                ? colors.accent
                : colors.muted
            }
          />
          <Text
            style={[
              styles.bottomText,
              isActive(pathname, bottomLeft.route) && styles.bottomTextActive,
            ]}
          >
            {bottomLeft.label}
          </Text>
        </Pressable>

        <Pressable onPress={() => setShowAdd(true)} style={styles.fab}>
          <Ionicons name="add" size={28} color={colors.onAccent} />
        </Pressable>

        <Pressable
          onPress={() => goBottom(bottomRight.route)}
          style={[
            styles.bottomItem,
            isActive(pathname, bottomRight.route) && styles.bottomItemActive,
          ]}
        >
          <Ionicons
            name={bottomRight.icon}
            size={19}
            color={
              isActive(pathname, bottomRight.route)
                ? colors.accent
                : colors.muted
            }
          />
          <Text
            style={[
              styles.bottomText,
              isActive(pathname, bottomRight.route) && styles.bottomTextActive,
            ]}
          >
            {bottomRight.label}
          </Text>
        </Pressable>
      </View>

      {/* Add transaction chooser */}
      <Modal
        visible={showAdd}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAdd(false)}
      >
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setShowAdd(false)}
        >
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>Add transaction</Text>
            <Text style={styles.sheetSub}>What are you adding?</Text>

            <Pressable
              style={styles.sheetButtonPrimary}
              onPress={() => goTop("/expense")}
            >
              <Ionicons name="cash-outline" size={18} color={colors.onAccent} />
              <Text style={styles.sheetButtonPrimaryText}>Add expense</Text>
            </Pressable>

            <Pressable
              style={styles.sheetButtonGhost}
              onPress={() => goTop("/income")}
            >
              <Ionicons name="bar-chart-outline" size={18} color={colors.ink} />
              <Text style={styles.sheetButtonGhostText}>Add income</Text>
            </Pressable>

            <Pressable
              style={styles.sheetButtonGhost}
              onPress={() => goTop("/savings")}
            >
              <Ionicons name="heart-outline" size={18} color={colors.ink} />
              <Text style={styles.sheetButtonGhostText}>Add savings goal</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },

  island: {
    position: "absolute",
    top: 54,
    alignSelf: "center",
    zIndex: 20,
    flexDirection: "row",
    gap: 4,
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    padding: 5,
    ...shadow,
  },
  islandItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
  },
  islandItemActive: { backgroundColor: colors.ink },
  islandText: { color: colors.muted, fontWeight: "700" },
  islandTextActive: { color: colors.accent },

  bottomBar: {
    position: "absolute",
    bottom: 22,
    alignSelf: "center",
    zIndex: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.card,
    borderRadius: radius.pill,
    paddingVertical: 8,
    paddingHorizontal: 12,
    ...shadow,
  },
  bottomItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
  },
  bottomItemActive: { backgroundColor: colors.ink },
  bottomText: { color: colors.muted, fontWeight: "700" },
  bottomTextActive: { color: colors.accent },

  fab: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 4,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(8,8,8,0.45)",
    justifyContent: "flex-end",
    padding: 20,
  },
  sheet: {
    backgroundColor: colors.card,
    borderRadius: 28,
    padding: 22,
    gap: 10,
  },
  sheetTitle: { color: colors.ink, fontSize: 22, fontWeight: "800" },
  sheetSub: { color: colors.muted, marginBottom: 6 },
  sheetButtonPrimary: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
    paddingVertical: 14,
    alignItems: "center",
  },
  sheetButtonPrimaryText: {
    color: colors.onAccent,
    fontWeight: "800",
    fontSize: 16,
  },
  sheetButtonGhost: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    borderRadius: radius.pill,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.line,
  },
  sheetButtonGhostText: { color: colors.ink, fontWeight: "700", fontSize: 16 },
});
