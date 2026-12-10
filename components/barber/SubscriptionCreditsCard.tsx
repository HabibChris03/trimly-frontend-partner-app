import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import useColors from "@/hooks/usecolor";
import { useToast } from "@/context/ToastContext";
import {
  PartnerSubscriptionStatus,
  SubscriptionBundle,
  subscriptionService,
} from "@/services/subscriptionService";

export function SubscriptionCreditsCard() {
  const colors = useColors();
  const { showToast } = useToast();
  const [status, setStatus] = useState<PartnerSubscriptionStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedBundle, setSelectedBundle] = useState<SubscriptionBundle | null>(null);
  const [payProvider, setPayProvider] = useState<"mtn" | "orange">("mtn");
  const [payerPhone, setPayerPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadStatus = async () => {
    try {
      const data = await subscriptionService.getStatus();
      setStatus(data);
      setPayProvider(data.payout_provider || "mtn");
      if (data.payout_phone) setPayerPhone(data.payout_phone);
      if (data.bundles?.length && !selectedBundle) {
        setSelectedBundle(data.bundles[0]);
      }
    } catch {
      // Non-blocking fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStatus();
  }, []);

  const handleSwitchPayoutNetwork = async (prov: "mtn" | "orange") => {
    try {
      await subscriptionService.updatePayoutProvider(prov, payerPhone || undefined);
      setStatus((prev) => (prev ? { ...prev, payout_provider: prov } : prev));
      showToast(
        `Receiving network set to ${prov === "mtn" ? "MTN MoMo" : "Orange Money"}.`,
        "success"
      );
    } catch (err: any) {
      showToast(err?.message || "Could not update payout network.", "error");
    }
  };

  const handlePurchase = async () => {
    if (!selectedBundle) return;
    if (!payerPhone.trim() || payerPhone.trim().length < 8) {
      showToast("Please enter a valid Cameroon Mobile Money number.", "warning");
      return;
    }
    setSubmitting(true);
    try {
      const res = await subscriptionService.purchaseBundle(
        selectedBundle.id,
        payProvider,
        payerPhone.trim()
      );
      showToast(
        res.message || `Payment prompt sent for ${selectedBundle.credits} credits.`,
        "success"
      );
      setModalVisible(false);
      loadStatus();
    } catch (err: any) {
      showToast(err?.message || "Could not initiate bundle payment.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !status) return null;

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: colors.primaryText }]}>
            Booking Credits & Plan
          </Text>
          <Text style={[styles.subtitle, { color: colors.secondaryText }]}>
            {status.in_grace_period
              ? `2-Week Grace Period: ${status.grace_days_left} day(s) remaining`
              : "1,000 FCFA = 5 completed appointments (PIN-verified)"}
          </Text>
        </View>
        <View
          style={[
            styles.badge,
            {
              backgroundColor: status.can_receive_bookings
                ? "rgba(199, 243, 107, 0.16)"
                : "rgba(239, 68, 68, 0.16)",
            },
          ]}
        >
          <Text
            style={{
              fontSize: 11,
              fontWeight: "800",
              color: status.can_receive_bookings ? colors.brand : "#EF4444",
            }}
          >
            {status.in_grace_period
              ? "GRACE ACTIVE"
              : `${status.credits_free} FREE`}
          </Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statBox, { backgroundColor: colors.background }]}>
          <Text style={[styles.statVal, { color: colors.primaryText }]}>
            {status.credits_available}
          </Text>
          <Text style={[styles.statLbl, { color: colors.secondaryText }]}>Available</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: colors.background }]}>
          <Text style={[styles.statVal, { color: colors.primaryText }]}>
            {status.credits_reserved}
          </Text>
          <Text style={[styles.statLbl, { color: colors.secondaryText }]}>In-Use</Text>
        </View>
        <View style={[styles.statBox, { backgroundColor: colors.background }]}>
          <Text style={[styles.statVal, { color: colors.brand }]}>
            {status.credibility_score}%
          </Text>
          <Text style={[styles.statLbl, { color: colors.secondaryText }]}>Credibility</Text>
        </View>
      </View>

      <View style={styles.networkRow}>
        <Text style={[styles.netLabel, { color: colors.secondaryText }]}>
          Receiving Network (0 FCFA same-network):
        </Text>
        <View style={{ flexDirection: "row", gap: 8, marginTop: 6 }}>
          {(["mtn", "orange"] as const).map((prov) => {
            const active = status.payout_provider === prov;
            return (
              <TouchableOpacity
                key={prov}
                onPress={() => handleSwitchPayoutNetwork(prov)}
                style={[
                  styles.netBtn,
                  {
                    backgroundColor: active ? colors.brand : colors.background,
                    borderColor: active ? colors.brand : colors.border,
                  },
                ]}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: "700",
                    color: active ? colors.onBrand : colors.primaryText,
                  }}
                >
                  {prov === "mtn" ? "MTN MoMo" : "Orange Money"}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => setModalVisible(true)}
        style={[styles.topUpBtn, { backgroundColor: colors.brand }]}
      >
        <Ionicons name="add-circle-outline" size={18} color={colors.onBrand} />
        <Text style={[styles.topUpBtnText, { color: colors.onBrand }]}>
          Top Up Credits (From 1,000 FCFA)
        </Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalSheet, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.headerRow}>
              <Text style={[styles.title, { color: colors.primaryText }]}>Buy Appointment Credits</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={22} color={colors.secondaryText} />
              </TouchableOpacity>
            </View>

            <View style={{ gap: 8, marginVertical: 12 }}>
              {(status.bundles || []).map((b) => {
                const active = selectedBundle?.id === b.id;
                return (
                  <TouchableOpacity
                    key={b.id}
                    onPress={() => setSelectedBundle(b)}
                    style={[
                      styles.bundleRow,
                      {
                        backgroundColor: colors.background,
                        borderColor: active ? colors.brand : colors.border,
                      },
                    ]}
                  >
                    <View>
                      <Text style={{ fontWeight: "700", color: colors.primaryText, fontSize: 13.5 }}>
                        {b.label}
                      </Text>
                      <Text style={{ color: colors.secondaryText, fontSize: 11.5 }}>
                        Deducted only on verified Completion PIN
                      </Text>
                    </View>
                    <Text style={{ fontWeight: "800", color: colors.brand, fontSize: 14 }}>
                      {b.price_xaf.toLocaleString()} FCFA
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={{ flexDirection: "row", gap: 8, marginBottom: 10 }}>
              {(["mtn", "orange"] as const).map((prov) => {
                const active = payProvider === prov;
                return (
                  <TouchableOpacity
                    key={prov}
                    onPress={() => setPayProvider(prov)}
                    style={[
                      styles.netBtn,
                      {
                        backgroundColor: active ? colors.brand : colors.background,
                        borderColor: active ? colors.brand : colors.border,
                      },
                    ]}
                  >
                    <Text style={{ fontSize: 12.5, fontWeight: "700", color: active ? colors.onBrand : colors.primaryText }}>
                      Pay with {prov === "mtn" ? "MTN MoMo" : "Orange Money"}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TextInput
              style={[
                styles.phoneInput,
                { backgroundColor: colors.background, borderColor: colors.border, color: colors.primaryText },
              ]}
              placeholder="e.g. 677123456 or 699123456"
              placeholderTextColor={colors.secondaryText}
              keyboardType="phone-pad"
              value={payerPhone}
              onChangeText={setPayerPhone}
            />

            <TouchableOpacity
              disabled={submitting}
              onPress={handlePurchase}
              style={[styles.topUpBtn, { backgroundColor: colors.brand, marginTop: 12, opacity: submitting ? 0.65 : 1 }]}
            >
              {submitting ? (
                <ActivityIndicator size="small" color={colors.onBrand} />
              ) : (
                <Text style={[styles.topUpBtnText, { color: colors.onBrand }]}>
                  Pay {selectedBundle ? `${selectedBundle.price_xaf.toLocaleString()} FCFA` : ""}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 14,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  title: { fontSize: 15, fontWeight: "800" },
  subtitle: { fontSize: 12, marginTop: 2 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  statsRow: { flexDirection: "row", gap: 8, marginTop: 12 },
  statBox: { flex: 1, borderRadius: 12, paddingVertical: 10, alignItems: "center" },
  statVal: { fontSize: 16, fontWeight: "800" },
  statLbl: { fontSize: 11, marginTop: 2 },
  networkRow: { marginTop: 12 },
  netLabel: { fontSize: 11.5, fontWeight: "600" },
  netBtn: {
    flex: 1,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  topUpBtn: {
    marginTop: 12,
    height: 44,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  topUpBtnText: { fontSize: 13.5, fontWeight: "800" },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.65)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    padding: 18,
    paddingBottom: 28,
  },
  bundleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  phoneInput: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 14,
  },
});
