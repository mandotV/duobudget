import SectionTitle from "@/components/SectionTitle";
import { colors } from "@/constants/theme";
import { sampleCards } from "@/lib/mock-data";
import { formatPeso } from "@/lib/money";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function CardsScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.eyebrow}>Wallets & banks</Text>
      <Text style={styles.title}>Cards & accounts</Text>
      <Text style={styles.intro}>
        Nickname + last 4 digits only. Never store full card numbers or CVVs.
      </Text>

      <SectionTitle title="Cards & e-wallets" />
      {sampleCards.map((card, index) => {
        const isDark = index % 3 === 0;
        return (
          <View
            key={card.id}
            style={[
              styles.cardVisual,
              isDark ? styles.cardDark : styles.cardLight,
            ]}
          >
            <View style={styles.rowBetween}>
              <Text style={[styles.bank, isDark && styles.bankLight]}>
                {card.bank}
              </Text>
              <Text style={[styles.owner, isDark && styles.ownerLight]}>
                {card.owner}
              </Text>
            </View>
            <Text style={[styles.nickname, isDark && styles.nicknameLight]}>
              {card.nickname}
            </Text>
            <View style={styles.rowBetween}>
              <Text style={[styles.last4, isDark && styles.last4Light]}>
                •••• {card.last4}
              </Text>
              <Text style={[styles.balance, isDark && styles.balanceLight]}>
                {formatPeso(card.balanceCentavos, true)}
              </Text>
            </View>
            {card.creditLimitCentavos ? (
              <Text style={[styles.limit, isDark && styles.limitLight]}>
                Limit {formatPeso(card.creditLimitCentavos, true)}
              </Text>
            ) : null}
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
  cardVisual: { borderRadius: 26, padding: 20, gap: 14 },
  cardDark: { backgroundColor: colors.ink },
  cardLight: { backgroundColor: colors.card },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  bank: { color: colors.ink, fontWeight: "800", fontSize: 15 },
  bankLight: { color: colors.accent },
  owner: { color: colors.muted, fontWeight: "700", fontSize: 12 },
  ownerLight: { color: colors.heroSub },
  nickname: { color: colors.ink, fontSize: 19, fontWeight: "800" },
  nicknameLight: { color: colors.heroText },
  last4: { color: colors.muted, fontWeight: "700", letterSpacing: 1.5 },
  last4Light: { color: colors.heroSub },
  balance: { color: colors.ink, fontWeight: "800", fontSize: 17 },
  balanceLight: { color: colors.heroText },
  limit: { color: colors.muted, fontSize: 12 },
  limitLight: { color: colors.heroSub },
});
