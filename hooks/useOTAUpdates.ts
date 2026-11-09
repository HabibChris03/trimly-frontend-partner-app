import { useEffect, useRef } from "react";
import { Alert, AppState, AppStateStatus, Linking, Platform } from "react-native";
import * as Updates from "expo-updates";
import Constants from "expo-constants";
import { API_BASE_URL } from "@/services/api";

const CHECK_INTERVAL_MS = 5 * 60 * 1000; // Throttle runtime checks to at most once every 5 minutes

/**
 * Comprehensive Auto-Update Hook for Trimly Partner:
 * 1. Checks and downloads Over-The-Air (OTA) updates via EAS Update automatically.
 * 2. Checks on initial mount and when the partner returns to the app from background.
 * 3. Inspects backend version requirements to prompt or enforce native APK / Store releases.
 */
export function useOTAUpdates() {
  const lastCheckTimeRef = useRef<number>(0);
  const isCheckingRef = useRef<boolean>(false);
  const hasPromptedNativeRef = useRef<boolean>(false);
  const hasPromptedOTARef = useRef<boolean>(false);

  const performUpdateChecks = async () => {
    const now = Date.now();
    if (isCheckingRef.current) return;
    if (now - lastCheckTimeRef.current < CHECK_INTERVAL_MS && lastCheckTimeRef.current !== 0) {
      return;
    }

    isCheckingRef.current = true;
    lastCheckTimeRef.current = now;

    try {
      // 1. Check Over-The-Air (EAS Update) for instant JS/Asset releases
      if (!__DEV__ && Platform.OS !== "web" && Updates.isEnabled) {
        try {
          const update = await Updates.checkForUpdateAsync();
          if (update.isAvailable) {
            // Automatically download the update bundle in background
            await Updates.fetchUpdateAsync();

            if (!hasPromptedOTARef.current) {
              hasPromptedOTARef.current = true;
              Alert.alert(
                "Update Ready",
                "A new update for Trimly Partner has been downloaded automatically. Restart now to apply the latest improvements?",
                [
                  {
                    text: "Later",
                    style: "cancel",
                  },
                  {
                    text: "Restart Now",
                    onPress: async () => {
                      try {
                        await Updates.reloadAsync();
                      } catch {
                        // Will apply automatically on next restart
                      }
                    },
                  },
                ]
              );
            }
            // Once OTA is applied, skip binary check for this cycle
            isCheckingRef.current = false;
            return;
          }
        } catch (otaErr) {
          if (__DEV__) {
            console.log("[OTA Updates] Check failed or offline:", otaErr);
          }
        }
      }

      // 2. Check Backend Version API for Native APK / App Store Releases
      if (Platform.OS !== "web" && !hasPromptedNativeRef.current) {
        try {
          const res = await fetch(`${API_BASE_URL}/api/v1/system/app-version?app=partner`);
          if (res.ok) {
            const data = await res.json();
            const installedVersionCode =
              Constants.expoConfig?.android?.versionCode ??
              (typeof Constants.nativeBuildVersion === "string"
                ? parseInt(Constants.nativeBuildVersion, 10)
                : 3);

            const latestCode = Number(data.latest_version_code || 0);
            const minCode = Number(data.min_supported_version_code || 0);
            const targetUrl =
              data.download_url ||
              data.store_url ||
              "https://trimly237.com/downloads/trimly-partner.apk";

            if (data.force_update || installedVersionCode < minCode) {
              hasPromptedNativeRef.current = true;
              Alert.alert(
                "Update Required",
                `A required update for Trimly Partner (v${data.latest_version || "latest"}) is available. Please update to continue managing appointments.`,
                [
                  {
                    text: "Update Now",
                    onPress: () => {
                      hasPromptedNativeRef.current = false;
                      Linking.openURL(targetUrl).catch(() => null);
                    },
                  },
                ],
                { cancelable: false }
              );
            } else if (installedVersionCode < latestCode) {
              hasPromptedNativeRef.current = true;
              Alert.alert(
                "New Version Available",
                `Version ${data.latest_version} of Trimly Partner is available with new features and stability fixes. Would you like to update?`,
                [
                  {
                    text: "Later",
                    style: "cancel",
                    onPress: () => {
                      // Allow re-prompting on a future session
                    },
                  },
                  {
                    text: "Update Now",
                    onPress: () => {
                      Linking.openURL(targetUrl).catch(() => null);
                    },
                  },
                ]
              );
            }
          }
        } catch (verErr) {
          // Ignore network or offline version checks
        }
      }
    } finally {
      isCheckingRef.current = false;
    }
  };

  useEffect(() => {
    // Check immediately on mount
    performUpdateChecks();

    // Check whenever the partner brings the app back to active state
    const subscription = AppState.addEventListener("change", (nextAppState: AppStateStatus) => {
      if (nextAppState === "active") {
        performUpdateChecks();
      }
    });

    return () => {
      subscription.remove();
    };
  }, []);
}
