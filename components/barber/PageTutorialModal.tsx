import { useLanguage } from "@/context/LanguageContext";
import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Animated,
  Easing,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, usePathname, useSegments } from "expo-router";
import * as SecureStore from "expo-secure-store";
import useColors from "@/hooks/usecolor";

export type SpotZone =
  | "top-left"
  | "top-right-bell"
  | "top-right-settings"
  | "top-right-help"
  | "search-bar"
  | "hero-banner"
  | "horizontal-cards"
  | "style-pills"
  | "main-list"
  | "bottom-cta"
  | "nav-tab-1"
  | "nav-tab-2"
  | "nav-tab-3"
  | "nav-tab-4";

export interface TutorialStep {
  title: string;
  badge?: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  tip?: string;
  gesture?: "tap" | "swipe" | "toggle" | "pin";
  actionLabel?: string;
  /** Route to automatically navigate to so the user sees the real page & button */
  route?: string;
  /** Screen region where the real button sits so the spotlight & hand point right at it */
  spotZone?: SpotZone;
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
const FULL_PARTNER_TOUR_KEY = "full_partner_interactive_tour_v3";

const ALL_BARBER_TUTORIAL_KEYS = [
  FULL_PARTNER_TOUR_KEY,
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

type TourRequestPayload = {
  title: string;
  subtitle?: string;
  steps: TutorialStep[];
  startIndex?: number;
  screenKey?: string;
};

type TourListener = (payload: TourRequestPayload) => void;
const tourListeners = new Set<TourListener>();

export function startBarberAppTour(payload: TourRequestPayload) {
  tourListeners.forEach((listener) => listener(payload));
}

function getSpotRect(
  zone: SpotZone | undefined,
  width: number,
  height: number,
  topInset: number,
  bottomInset: number
): {
  top: number;
  left: number;
  spotWidth: number;
  spotHeight: number;
  isBottomHalf: boolean;
} {
  const safeTop = Math.max(topInset, 16);
  const safeBottom = Math.max(bottomInset, 12);
  const tabBarWidth = width - 32;
  const singleTabWidth = tabBarWidth / 4;
  const tabTop = height - safeBottom - 64;

  switch (zone) {
    case "top-left":
      return {
        top: safeTop + 6,
        left: 14,
        spotWidth: Math.min(200, width * 0.52),
        spotHeight: 50,
        isBottomHalf: false,
      };
    case "top-right-bell":
      return {
        top: safeTop + 6,
        left: width - 148,
        spotWidth: 44,
        spotHeight: 44,
        isBottomHalf: false,
      };
    case "top-right-settings":
      return {
        top: safeTop + 6,
        left: width - 102,
        spotWidth: 44,
        spotHeight: 44,
        isBottomHalf: false,
      };
    case "top-right-help":
      return {
        top: safeTop + 6,
        left: width - 56,
        spotWidth: 44,
        spotHeight: 44,
        isBottomHalf: false,
      };
    case "search-bar":
      return {
        top: safeTop + 62,
        left: 14,
        spotWidth: width - 28,
        spotHeight: 56,
        isBottomHalf: false,
      };
    case "hero-banner":
      return {
        top: safeTop + 126,
        left: 14,
        spotWidth: width - 28,
        spotHeight: 104,
        isBottomHalf: false,
      };
    case "horizontal-cards":
      return {
        top: safeTop + 238,
        left: 14,
        spotWidth: width - 28,
        spotHeight: 108,
        isBottomHalf: false,
      };
    case "style-pills":
      return {
        top: safeTop + 354,
        left: 14,
        spotWidth: width - 28,
        spotHeight: 64,
        isBottomHalf: true,
      };
    case "main-list":
      return {
        top: Math.min(safeTop + 428, height - safeBottom - 210),
        left: 14,
        spotWidth: width - 28,
        spotHeight: 108,
        isBottomHalf: true,
      };
    case "bottom-cta":
      return {
        top: height - safeBottom - 134,
        left: 16,
        spotWidth: width - 32,
        spotHeight: 56,
        isBottomHalf: true,
      };
    case "nav-tab-1":
      return {
        top: tabTop,
        left: 16,
        spotWidth: singleTabWidth,
        spotHeight: 64,
        isBottomHalf: true,
      };
    case "nav-tab-2":
      return {
        top: tabTop,
        left: 16 + singleTabWidth,
        spotWidth: singleTabWidth,
        spotHeight: 64,
        isBottomHalf: true,
      };
    case "nav-tab-3":
      return {
        top: tabTop,
        left: 16 + singleTabWidth * 2,
        spotWidth: singleTabWidth,
        spotHeight: 64,
        isBottomHalf: true,
      };
    case "nav-tab-4":
      return {
        top: tabTop,
        left: 16 + singleTabWidth * 3,
        spotWidth: singleTabWidth,
        spotHeight: 64,
        isBottomHalf: true,
      };
    default:
      return {
        top: safeTop + 126,
        left: 16,
        spotWidth: width - 32,
        spotHeight: 90,
        isBottomHalf: false,
      };
  }
}

export function PageTutorialModal({
  screenKey,
  title,
  subtitle,
  steps,
  visible: controlledVisible,
  onClose,
  autoTrigger = false,
}: PageTutorialModalProps) {
  const { language } = useLanguage();
  const colors = useColors();
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const [internalVisible, setInternalVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const fingerAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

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
      }, 500);
      return () => {
        mounted = false;
        clearTimeout(timer);
      };
    }
  }, [screenKey, autoTrigger]);

  useEffect(() => {
    if (isModalVisible) {
      setCurrentStep(0);
    }
  }, [isModalVisible]);

  // Automatically navigate to the step's target page so the real button is on screen
  useEffect(() => {
    if (!isModalVisible || !steps || !steps[currentStep]) return;
    const targetRoute = steps[currentStep].route;
    if (targetRoute) {
      const normalizedTarget = targetRoute.replace("/(barbers)", "") || "/";
      const normalizedCurrent = pathname.replace("/(barbers)", "") || "/";
      if (normalizedCurrent !== normalizedTarget && pathname !== targetRoute) {
        try {
          router.navigate(targetRoute as any);
        } catch {}
      }
    }
  }, [isModalVisible, currentStep, steps, pathname, router]);

  // Looping hand bounce + spotlight ring pulse
  useEffect(() => {
    if (!isModalVisible) return;
    fingerAnim.setValue(0);
    pulseAnim.setValue(1);

    const bounce = Animated.loop(
      Animated.sequence([
        Animated.timing(fingerAnim, {
          toValue: 1,
          duration: 520,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(fingerAnim, {
          toValue: 0,
          duration: 520,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.04,
          duration: 650,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 650,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    );

    bounce.start();
    pulse.start();

    return () => {
      bounce.stop();
      pulse.stop();
    };
  }, [isModalVisible, currentStep, fingerAnim, pulseAnim]);

  const handleClose = useCallback(async () => {
    await markTutorialSeen(screenKey);
    await markTutorialSeen(FULL_PARTNER_TOUR_KEY);
    setInternalVisible(false);
    onClose?.();
  }, [screenKey, onClose]);

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      await handleClose();
    }
  };

  const handleBack = () => {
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

  const { top, left, spotWidth, spotHeight, isBottomHalf } = getSpotRect(
    step.spotZone,
    width,
    height,
    insets.top,
    insets.bottom
  );

  const spotCenterX = left + spotWidth / 2;
  const arrowLeft = Math.max(24, Math.min(width - 44, spotCenterX - 10));

  const handTranslateY = fingerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, isBottomHalf ? -10 : 10],
  });

  return (
    <Modal
      visible={isModalVisible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.overlayRoot} pointerEvents="box-none">
        {/* 4 Semi-Transparent Masks around the exact button so the real button shines through */}
        <View
          style={[
            styles.maskPane,
            { top: 0, left: 0, right: 0, height: Math.max(0, top) },
          ]}
        />
        <View
          style={[
            styles.maskPane,
            {
              top: top + spotHeight,
              left: 0,
              right: 0,
              bottom: 0,
            },
          ]}
        />
        <View
          style={[
            styles.maskPane,
            {
              top,
              left: 0,
              width: Math.max(0, left),
              height: spotHeight,
            },
          ]}
        />
        <View
          style={[
            styles.maskPane,
            {
              top,
              left: left + spotWidth,
              right: 0,
              height: spotHeight,
            },
          ]}
        />

        {/* GLOWING SPOTLIGHT CUTOUT RING DIRECTLY OVER THE REAL BUTTON */}
        <Animated.View
          style={[
            styles.spotlightRing,
            {
              top: top - 4,
              left: left - 4,
              width: spotWidth + 8,
              height: spotHeight + 8,
              borderColor: brandColor,
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleNext}
            style={StyleSheet.absoluteFill}
          />
          {step.actionLabel ? (
            <View
              style={[
                styles.spotFloatingTag,
                {
                  backgroundColor: brandColor,
                  top: isBottomHalf ? -24 : undefined,
                  bottom: !isBottomHalf ? -24 : undefined,
                },
              ]}
            >
              <Ionicons name={step.icon} size={12} color="#171918" />
              <Text style={styles.spotFloatingTagText} numberOfLines={1}>
                {step.actionLabel}
              </Text>
            </View>
          ) : null}
        </Animated.View>

        {/* ANIMATED BOUNCING HAND POINTER POINTING AT THE EXACT BUTTON */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.handPointerContainer,
            {
              left: Math.max(16, Math.min(width - 56, spotCenterX - 18)),
              top: isBottomHalf ? top - 46 : top + spotHeight + 4,
              transform: [{ translateY: handTranslateY }],
            },
          ]}
        >
          <Text style={styles.handEmoji}>{isBottomHalf ? "👇" : "👆"}</Text>
        </Animated.View>

        {/* COMPACT SPEECH BUBBLE CALLOUT (Positioned Above or Below the Button) */}
        <View
          style={[
            styles.calloutPositioner,
            isBottomHalf
              ? { bottom: Math.max(height - top + 46, 130) }
              : { top: Math.min(top + spotHeight + 46, height - 250) },
          ]}
        >
          {!isBottomHalf && (
            <View
              style={[
                styles.arrowUp,
                {
                  marginLeft: arrowLeft - 16,
                  borderBottomColor: brandColor,
                },
              ]}
            />
          )}

          <View
            style={[
              styles.calloutCard,
              {
                backgroundColor: colors.card || "#1F2320",
                borderColor: brandColor,
              },
            ]}
          >
            <View style={styles.cardTopRow}>
              <View style={styles.stepPill}>
                <View
                  style={[styles.liveDot, { backgroundColor: brandColor }]}
                />
                <Text style={[styles.stepPillText, { color: brandColor }]}>
                  {currentStep + 1} / {steps.length}{" "}
                  {step.badge ? `• ${step.badge}` : ""}
                </Text>
              </View>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={handleClose}
                style={styles.skipChip}
              >
                <Text style={styles.skipChipText}>
                  {isFr ? "Fermer ✕" : "Skip ✕"}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.titleRow}>
              <View
                style={[
                  styles.miniIconBox,
                  { backgroundColor: "rgba(199, 243, 107, 0.16)" },
                ]}
              >
                <Ionicons name={step.icon} size={18} color={brandColor} />
              </View>
              <Text
                style={[
                  styles.stepTitle,
                  { color: colors.primaryText || "#F5F5F2" },
                ]}
              >
                {step.title}
              </Text>
            </View>

            <Text
              style={[
                styles.stepDescription,
                { color: colors.secondaryText || "#D0D6CE" },
              ]}
            >
              {step.description}
            </Text>

            {step.tip ? (
              <Text style={[styles.microTip, { color: brandColor }]}>
                💡 {step.tip}
              </Text>
            ) : null}

            <View style={styles.controlsRow}>
              <Text style={styles.tapSpotHint}>
                {isFr
                  ? "Touchez la zone illuminée ou Suivant"
                  : "Tap glowing button or Next"}
              </Text>

              <View style={styles.btnGroup}>
                {currentStep > 0 && (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={handleBack}
                    style={[
                      styles.backBtn,
                      { borderColor: colors.border || "#383D38" },
                    ]}
                  >
                    <Ionicons
                      name="chevron-back"
                      size={15}
                      color={colors.primaryText || "#F5F5F2"}
                    />
                  </TouchableOpacity>
                )}

                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={handleNext}
                  style={[styles.nextBtn, { backgroundColor: brandColor }]}
                >
                  <Text style={styles.nextBtnText}>
                    {isLastStep
                      ? isFr
                        ? "Terminer 🎉"
                        : "Finish 🎉"
                      : isFr
                      ? "Suivant →"
                      : "Next →"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {isBottomHalf && (
            <View
              style={[
                styles.arrowDown,
                {
                  marginLeft: arrowLeft - 16,
                  borderTopColor: brandColor,
                },
              ]}
            />
          )}
        </View>
      </View>
    </Modal>
  );
}

/**
 * Root-level Full Partner App Interactive Tour Modal mounted in app/_layout.tsx
 */
export function GlobalBarberAppTour({
  defaultTour,
}: {
  defaultTour: { title: string; subtitle?: string; steps: TutorialStep[] };
}) {
  const segments = useSegments();
  const [tourState, setTourState] = useState<{
    visible: boolean;
    title: string;
    subtitle?: string;
    steps: TutorialStep[];
    screenKey: string;
  }>({
    visible: false,
    title: defaultTour.title,
    subtitle: defaultTour.subtitle,
    steps: defaultTour.steps,
    screenKey: FULL_PARTNER_TOUR_KEY,
  });

  useEffect(() => {
    const handler: TourListener = (payload) => {
      setTourState({
        visible: true,
        title: payload.title,
        subtitle: payload.subtitle,
        steps: payload.steps,
        screenKey: payload.screenKey || FULL_PARTNER_TOUR_KEY,
      });
    };
    tourListeners.add(handler);
    return () => {
      tourListeners.delete(handler);
    };
  }, []);

  useEffect(() => {
    const isPhoneApp = Platform.OS === "ios" || Platform.OS === "android";
    const inBarberTabs =
      segments[0] === "(barbers)" || segments[0] === "(sub-barber)";
    if (!isPhoneApp || !inBarberTabs) return;

    let mounted = true;
    const timer = setTimeout(() => {
      isTutorialSeen(FULL_PARTNER_TOUR_KEY).then((seen) => {
        if (mounted && !seen) {
          setTourState({
            visible: true,
            title: defaultTour.title,
            subtitle: defaultTour.subtitle,
            steps: defaultTour.steps,
            screenKey: FULL_PARTNER_TOUR_KEY,
          });
        }
      });
    }, 900);

    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, [segments, defaultTour]);

  return (
    <PageTutorialModal
      visible={tourState.visible}
      autoTrigger={false}
      screenKey={tourState.screenKey}
      title={tourState.title}
      subtitle={tourState.subtitle}
      steps={tourState.steps}
      onClose={() =>
        setTourState((prev) => ({
          ...prev,
          visible: false,
        }))
      }
    />
  );
}

const styles = StyleSheet.create({
  overlayRoot: {
    flex: 1,
    position: "relative",
  },
  maskPane: {
    position: "absolute",
    backgroundColor: "rgba(6, 8, 7, 0.68)",
  },
  spotlightRing: {
    position: "absolute",
    borderRadius: 18,
    borderWidth: 2.5,
    backgroundColor: "rgba(199, 243, 107, 0.08)",
    shadowColor: "#C7F36B",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 14,
    elevation: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  spotFloatingTag: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  spotFloatingTagText: {
    fontSize: 10.5,
    fontWeight: "900",
    color: "#171918",
  },
  handPointerContainer: {
    position: "absolute",
    zIndex: 30,
  },
  handEmoji: {
    fontSize: 34,
  },
  calloutPositioner: {
    position: "absolute",
    left: 16,
    right: 16,
    zIndex: 40,
  },
  arrowUp: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderBottomWidth: 10,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  arrowDown: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 10,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  calloutCard: {
    borderRadius: 20,
    borderWidth: 2,
    padding: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.55,
    shadowRadius: 20,
    elevation: 16,
  },
  cardTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  stepPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(199, 243, 107, 0.14)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  stepPillText: {
    fontSize: 11,
    fontWeight: "800",
  },
  skipChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
  },
  skipChipText: {
    color: "#D5DBD4",
    fontSize: 11,
    fontWeight: "700",
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 6,
  },
  miniIconBox: {
    width: 30,
    height: 30,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  stepTitle: {
    flex: 1,
    fontSize: 15.5,
    fontWeight: "900",
  },
  stepDescription: {
    fontSize: 13,
    lineHeight: 18.5,
    fontWeight: "500",
    marginBottom: 6,
  },
  microTip: {
    fontSize: 11.5,
    fontWeight: "700",
    marginBottom: 8,
  },
  controlsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  tapSpotHint: {
    fontSize: 10.5,
    color: "#9EA69D",
    fontWeight: "600",
    flex: 1,
    marginRight: 8,
  },
  btnGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  nextBtn: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  nextBtnText: {
    fontSize: 12.5,
    fontWeight: "900",
    color: "#171918",
  },
});

export default PageTutorialModal;
