import { useLanguage } from "@/context/LanguageContext";
import React, { useState, useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as SecureStore from "expo-secure-store";
import useColors from "@/hooks/usecolor";

export interface TutorialStep {
  title: string;
  badge?: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  tip?: string;
  gesture?: "tap" | "swipe" | "toggle" | "pin";
  actionLabel?: string;
}

export interface PageTutorialModalProps {
  screenKey: string;
  title: string;
  subtitle?: string;
  steps: TutorialStep[];
  visible?: boolean;
  onClose?: () => void;
  autoTrigger?: boolean;
}

const STORAGE_PREFIX = "trimly_tutorial_seen_";

async function isTutorialSeen(key: string): Promise<boolean> {
  try {
    if (Platform.OS === "web") {
      return localStorage.getItem(STORAGE_PREFIX + key) === "true";
    }
    const val = await SecureStore.getItemAsync(STORAGE_PREFIX + key);
    return val === "true";
  } catch {
    return false;
  }
}

async function markTutorialSeen(key: string): Promise<void> {
  try {
    if (Platform.OS === "web") {
      localStorage.setItem(STORAGE_PREFIX + key, "true");
    } else {
      await SecureStore.setItemAsync(STORAGE_PREFIX + key, "true");
    }
  } catch {}
}

const ALL_BARBER_TUTORIAL_KEYS = [
  "barber_dashboard",
  "barber_bookings_schedule",
  "barber_earnings",
  "manage_services",
  "manage_staff",
  "salon_management",
  "active_barbers",
  "partner_availability",
  "partner_portfolio",
];

export async function resetAllBarberTutorials(): Promise<void> {
  for (const key of ALL_BARBER_TUTORIAL_KEYS) {
    try {
      if (Platform.OS === "web") {
        localStorage.removeItem(STORAGE_PREFIX + key);
      } else {
        await SecureStore.deleteItemAsync(STORAGE_PREFIX + key);
      }
    } catch {}
  }
}

function inferGestureMeta(
  step: TutorialStep,
  isFr: boolean
): {
  gestureType: "tap" | "swipe" | "toggle" | "pin";
  gestureBadge: string;
  mockButtonLabel: string;
} {
  const iconStr = String(step.icon || "").toLowerCase();
  const titleStr = String(step.title || "").toLowerCase();

  if (
    step.gesture === "toggle" ||
    iconStr.includes("flash") ||
    iconStr.includes("power") ||
    iconStr.includes("sunny") ||
    titleStr.includes("auto-confirm") ||
    titleStr.includes("switch")
  ) {
    return {
      gestureType: "toggle",
      gestureBadge: isFr ? "🔄 BASCULER LE BOUTON" : "🔄 1-TAP SWITCH",
      mockButtonLabel:
        step.actionLabel ||
        (isFr ? "Activer Auto-Confirmation" : "Toggle Auto-Confirm ON"),
    };
  }

  if (
    step.gesture === "pin" ||
    titleStr.includes("code") ||
    titleStr.includes("pin")
  ) {
    return {
      gestureType: "pin",
      gestureBadge: isFr ? "🔢 CODE D'ARRIVÉE 4 CHIFFRES" : "🔢 4-DIGIT ARRIVAL PIN",
      mockButtonLabel:
        step.actionLabel ||
        (isFr ? "Entrer Code : 4 8 2 9" : "Verify PIN: 4 8 2 9"),
    };
  }

  if (
    step.gesture === "swipe" ||
    iconStr.includes("camera") ||
    iconStr.includes("image") ||
    titleStr.includes("photo")
  ) {
    return {
      gestureType: "swipe",
      gestureBadge: isFr ? "👉 GLISSER & CHOISIR" : "👉 SWIPE & UPLOAD",
      mockButtonLabel:
        step.actionLabel ||
        (isFr ? "Ajouter Photo Coupe HD" : "Upload Fresh Cut Photo"),
    };
  }

  return {
    gestureType: "tap",
    gestureBadge: isFr ? "👆 APPUYER ICI" : "👆 SINGLE TAP",
    mockButtonLabel:
      step.actionLabel ||
      step.badge ||
      (isFr ? "Appuyer sur ce bouton" : "Tap Highlighted Action"),
  };
}

export function PageTutorialModal({
  screenKey,
  title,
  subtitle,
  steps,
  visible: controlledVisible,
  onClose,
  autoTrigger = true,
}: PageTutorialModalProps) {
  const { language } = useLanguage();
  const colors = useColors();
  const [internalVisible, setInternalVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [tapFeedback, setTapFeedback] = useState(false);

  // PLAYit-style looping animations: finger bounce, swipe X, and expanding touch ripple
  const fingerAnim = useRef(new Animated.Value(0)).current;
  const rippleScale = useRef(new Animated.Value(0.6)).current;
  const rippleOpacity = useRef(new Animated.Value(0.85)).current;

  // Show modal if EITHER parent manually opened it (controlledVisible === true)
  // OR autoTrigger opened it on first-time phone install (internalVisible === true)
  const isModalVisible = Boolean(controlledVisible || internalVisible);

  useEffect(() => {
    const isPhoneApp = Platform.OS === "ios" || Platform.OS === "android";
    if (autoTrigger && isPhoneApp) {
      let mounted = true;
      const timer = setTimeout(() => {
        isTutorialSeen(screenKey).then((seen) => {
          if (mounted && !seen) {
            setInternalVisible(true);
          }
        });
      }, 450);
      return () => {
        mounted = false;
        clearTimeout(timer);
      };
    }
  }, [screenKey, autoTrigger]);

  useEffect(() => {
    if (isModalVisible) {
      setCurrentStep(0);
      setTapFeedback(false);
    }
  }, [isModalVisible]);

  useEffect(() => {
    if (!isModalVisible) return;

    fingerAnim.setValue(0);
    rippleScale.setValue(0.6);
    rippleOpacity.setValue(0.85);

    const fingerLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(fingerAnim, {
          toValue: 1,
          duration: 650,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(fingerAnim, {
          toValue: 0,
          duration: 650,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );

    const rippleLoop = Animated.loop(
      Animated.parallel([
        Animated.timing(rippleScale, {
          toValue: 1.9,
          duration: 1300,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(rippleOpacity, {
          toValue: 0,
          duration: 1300,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ])
    );

    fingerLoop.start();
    rippleLoop.start();

    return () => {
      fingerLoop.stop();
      rippleLoop.stop();
    };
  }, [isModalVisible, currentStep, fingerAnim, rippleScale, rippleOpacity]);

  const handleClose = async () => {
    await markTutorialSeen(screenKey);
    setInternalVisible(false);
    onClose?.();
  };

  const handleNext = async () => {
    setTapFeedback(false);
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      await handleClose();
    }
  };

  const handleInteractiveSpotTap = () => {
    if (tapFeedback) return;
    setTapFeedback(true);
    setTimeout(() => {
      handleNext();
    }, 420);
  };

  const handleBack = () => {
    setTapFeedback(false);
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  if (!isModalVisible || !steps || steps.length === 0) {
    return null;
  }

  const step = steps[currentStep];
  const isLastStep = currentStep === steps.length - 1;
  const isFr = language === "fr";
  const brandColor = colors.brand || "#C7F36B";
  const { gestureType, gestureBadge, mockButtonLabel } = inferGestureMeta(
    step,
    isFr
  );

  const fingerTranslateY = fingerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, gestureType === "swipe" ? 2 : -12],
  });

  const fingerTranslateX = fingerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, gestureType === "swipe" ? 22 : 0],
  });

  const targetScale = fingerAnim.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0.96, 1],
  });

  return (
    <Modal
      visible={isModalVisible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.backdrop}>
        {/* Top Floating Coach Header (PLAYit Style) */}
        <View style={styles.floatingHeader}>
          <View style={styles.coachPill}>
            <View style={[styles.liveDot, { backgroundColor: brandColor }]} />
            <Text style={[styles.coachPillText, { color: brandColor }]}>
              {isFr ? "COACH PARTENAIRE INTERACTIF" : "INTERACTIVE PARTNER COACH"} •{" "}
              {currentStep + 1}/{steps.length}
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.75}
            onPress={handleClose}
            style={styles.skipTopBtn}
          >
            <Text style={styles.skipTopBtnText}>
              {isFr ? "Fermer ✕" : "Skip ✕"}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={{ width: "100%", maxWidth: 420 }}
          contentContainerStyle={styles.coachContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* 1. PLAYit-STYLE SPOTLIGHT CUTOUT TARGET AREA */}
          <View style={styles.spotlightWrapper}>
            <Text style={styles.tryItHint}>
              {isFr
                ? "👇 Touchez le bouton illuminé pour essayer !"
                : "👇 Tap the glowing button below to try it!"}
            </Text>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleInteractiveSpotTap}
              style={[
                styles.spotlightCutoutBox,
                {
                  borderColor: tapFeedback ? "#22C55E" : brandColor,
                  backgroundColor: tapFeedback
                    ? "rgba(34, 197, 94, 0.14)"
                    : "rgba(199, 243, 107, 0.08)",
                },
              ]}
            >
              {/* Simulated Dimmed Background App Bars */}
              <View style={styles.mockAppSkeletonRow}>
                <View style={styles.mockSkeletonCircle} />
                <View style={styles.mockSkeletonBarLong} />
                <View style={styles.mockSkeletonBarShort} />
              </View>

              {/* Glowing Highlighted Interactive Target Button */}
              <Animated.View
                style={[
                  styles.highlightedTargetPill,
                  {
                    backgroundColor: tapFeedback ? "#22C55E" : brandColor,
                    transform: [{ scale: targetScale }],
                  },
                ]}
              >
                <Ionicons
                  name={tapFeedback ? "checkmark-circle" : step.icon}
                  size={22}
                  color="#171918"
                />
                <Text style={styles.highlightedTargetText} numberOfLines={1}>
                  {tapFeedback
                    ? isFr
                      ? "Parfait ! Étape validée 🎉"
                      : "Awesome! Step mastered 🎉"
                    : mockButtonLabel}
                </Text>

                {/* Pulsing Touch Target Ring */}
                <View style={styles.touchTargetAnchor}>
                  <Animated.View
                    style={[
                      styles.touchRippleRing,
                      {
                        borderColor: "#171918",
                        transform: [{ scale: rippleScale }],
                        opacity: rippleOpacity,
                      },
                    ]}
                  />
                  <View style={styles.touchCenterDot} />
                </View>
              </Animated.View>

              {/* Floating Animated Hand / Finger Gesture Overlay */}
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.floatingHandCursor,
                  {
                    transform: [
                      { translateY: fingerTranslateY },
                      { translateX: fingerTranslateX },
                    ],
                  },
                ]}
              >
                <Text style={styles.handEmoji}>
                  {gestureType === "swipe" ? "👉" : "👆"}
                </Text>
              </Animated.View>
            </TouchableOpacity>

            {/* Vertical Dashed Pointer Line connecting Spotlight to Coach Bubble */}
            <View style={styles.pointerConnector}>
              <View
                style={[styles.pointerDot, { backgroundColor: brandColor }]}
              />
              <View
                style={[styles.pointerLine, { backgroundColor: brandColor }]}
              />
              <View
                style={[
                  styles.pointerTriangle,
                  { borderBottomColor: colors.card || "#222623" },
                ]}
              />
            </View>
          </View>

          {/* 2. PLAYit-STYLE SPEECH BUBBLE CALLOUT CARD */}
          <View
            style={[
              styles.calloutBubble,
              {
                backgroundColor: colors.card || "#222623",
                borderColor: brandColor,
              },
            ]}
          >
            {/* Context Header & Gesture Badge */}
            <View style={styles.bubbleTopMeta}>
              <View
                style={[
                  styles.gestureBadgePill,
                  { backgroundColor: "rgba(199, 243, 107, 0.16)" },
                ]}
              >
                <Text style={[styles.gestureBadgeText, { color: brandColor }]}>
                  {gestureBadge}
                </Text>
              </View>

              {step.badge ? (
                <Text
                  style={[
                    styles.contextBadgeText,
                    { color: colors.secondaryText || "#A6ACA5" },
                  ]}
                >
                  {step.badge}
                </Text>
              ) : null}
            </View>

            {/* Step Title */}
            <Text
              style={[
                styles.stepTitle,
                { color: colors.primaryText || "#F5F5F2" },
              ]}
            >
              {step.title}
            </Text>

            {/* Child-Simple Explanation */}
            <Text
              style={[
                styles.stepDescription,
                { color: colors.secondaryText || "#C2C8C1" },
              ]}
            >
              {step.description}
            </Text>

            {/* Kid-Simple Tip Box */}
            {step.tip ? (
              <View
                style={[
                  styles.proTipBox,
                  {
                    backgroundColor: colors.background || "#171918",
                    borderColor: colors.border || "#383D38",
                  },
                ]}
              >
                <Text style={{ fontSize: 16, marginRight: 8 }}>💡</Text>
                <Text
                  style={[
                    styles.proTipText,
                    { color: colors.secondaryText || "#A6ACA5" },
                  ]}
                >
                  <Text
                    style={{
                      fontWeight: "800",
                      color: brandColor,
                    }}
                  >
                    {isFr ? "Conseil Pro : " : "Simple Pro Tip: "}
                  </Text>
                  {step.tip}
                </Text>
              </View>
            ) : null}

            {/* Step Dots & Bottom Controls */}
            <View style={styles.footerControls}>
              {/* Progress Dots */}
              <View style={styles.dotsRow}>
                {steps.map((_, idx) => (
                  <View
                    key={idx}
                    style={[
                      styles.dot,
                      {
                        backgroundColor:
                          idx === currentStep
                            ? brandColor
                            : idx < currentStep
                            ? "rgba(199, 243, 107, 0.45)"
                            : "rgba(255, 255, 255, 0.18)",
                        width: idx === currentStep ? 20 : 7,
                      },
                    ]}
                  />
                ))}
              </View>

              {/* Back & Next / Got It Buttons */}
              <View style={styles.navButtonsRow}>
                {currentStep > 0 ? (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={handleBack}
                    style={[
                      styles.backButton,
                      {
                        backgroundColor: colors.background || "#171918",
                        borderColor: colors.border || "#383D38",
                      },
                    ]}
                  >
                    <Ionicons
                      name="chevron-back"
                      size={16}
                      color={colors.primaryText || "#F5F5F2"}
                    />
                    <Text
                      style={[
                        styles.backButtonText,
                        { color: colors.primaryText || "#F5F5F2" },
                      ]}
                    >
                      {isFr ? "Retour" : "Back"}
                    </Text>
                  </TouchableOpacity>
                ) : null}

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleNext}
                  style={[
                    styles.nextButton,
                    { backgroundColor: brandColor },
                  ]}
                >
                  <Text
                    style={[
                      styles.nextButtonText,
                      { color: colors.onBrand || "#171918" },
                    ]}
                  >
                    {isLastStep
                      ? isFr
                        ? "Compris ! C'est parti 🚀"
                        : "Got It! Let's Go 🚀"
                      : isFr
                      ? "Suivant →"
                      : "Next →"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Guide Topic Subtitle Footer */}
          <Text style={styles.topicFooterText}>
            {title} {subtitle ? `• ${subtitle}` : ""}
          </Text>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(8, 10, 9, 0.88)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 28,
  },
  floatingHeader: {
    width: "100%",
    maxWidth: 420,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  coachPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(199, 243, 107, 0.3)",
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  coachPillText: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  skipTopBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  skipTopBtnText: {
    color: "#E2E6E1",
    fontSize: 12,
    fontWeight: "700",
  },
  coachContainer: {
    alignItems: "center",
    paddingBottom: 16,
  },
  spotlightWrapper: {
    width: "100%",
    alignItems: "center",
  },
  tryItHint: {
    color: "#D5DBD4",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 8,
    textAlign: "center",
  },
  spotlightCutoutBox: {
    width: "100%",
    borderRadius: 22,
    borderWidth: 2,
    borderStyle: "dashed",
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "visible",
  },
  mockAppSkeletonRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    width: "100%",
    marginBottom: 12,
    opacity: 0.35,
  },
  mockSkeletonCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "#A6ACA5",
  },
  mockSkeletonBarLong: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#A6ACA5",
  },
  mockSkeletonBarShort: {
    width: 48,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#A6ACA5",
  },
  highlightedTargetPill: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 16,
    shadowColor: "#C7F36B",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 16,
    elevation: 10,
  },
  highlightedTargetText: {
    flex: 1,
    marginHorizontal: 10,
    fontSize: 15,
    fontWeight: "900",
    color: "#171918",
  },
  touchTargetAnchor: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  touchRippleRing: {
    position: "absolute",
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2.5,
  },
  touchCenterDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#171918",
  },
  floatingHandCursor: {
    position: "absolute",
    bottom: -14,
    right: 26,
    zIndex: 20,
  },
  handEmoji: {
    fontSize: 32,
  },
  pointerConnector: {
    alignItems: "center",
    marginVertical: 2,
  },
  pointerDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  pointerLine: {
    width: 2,
    height: 18,
  },
  pointerTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  calloutBubble: {
    width: "100%",
    borderRadius: 24,
    borderWidth: 1.5,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 14,
  },
  bubbleTopMeta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  gestureBadgePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  gestureBadgeText: {
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
  contextBadgeText: {
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 8,
    lineHeight: 24,
  },
  stepDescription: {
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 14,
    fontWeight: "500",
  },
  proTipBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    marginBottom: 16,
  },
  proTipText: {
    fontSize: 12.5,
    lineHeight: 18,
    flex: 1,
  },
  footerControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  dotsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  navButtonsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
  },
  backButtonText: {
    fontSize: 13,
    fontWeight: "700",
  },
  nextButton: {
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  nextButtonText: {
    fontSize: 13.5,
    fontWeight: "900",
  },
  topicFooterText: {
    color: "rgba(255, 255, 255, 0.45)",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 14,
    textAlign: "center",
  },
});

export default PageTutorialModal;
