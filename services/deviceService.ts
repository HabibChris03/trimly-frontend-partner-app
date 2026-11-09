import * as Device from "expo-device";
import * as SecureStore from "expo-secure-store";
import Constants from "expo-constants";
import { Platform } from "react-native";

const DEVICE_ID_KEY = "trimly_device_unique_id";
let cachedDeviceId: string | null = null;

function generateUUID(): string {
  return "dev-" + Math.random().toString(36).substring(2, 15) + "-" + Date.now().toString(36);
}

export async function getDeviceId(): Promise<string> {
  if (cachedDeviceId) return cachedDeviceId;

  try {
    if (Platform.OS === "web") {
      let stored = localStorage.getItem(DEVICE_ID_KEY);
      if (!stored) {
        stored = generateUUID();
        localStorage.setItem(DEVICE_ID_KEY, stored);
      }
      cachedDeviceId = stored;
      return stored;
    } else {
      let stored = await SecureStore.getItemAsync(DEVICE_ID_KEY);
      if (!stored) {
        stored = generateUUID();
        await SecureStore.setItemAsync(DEVICE_ID_KEY, stored);
      }
      cachedDeviceId = stored;
      return stored;
    }
  } catch {
    const fallback = generateUUID();
    cachedDeviceId = fallback;
    return fallback;
  }
}

export function getDeviceName(): string {
  if (Platform.OS === "web") {
    return "Web Browser";
  }
  const brand = Device.brand ? `${Device.brand} ` : "";
  const model = Device.modelName || Device.deviceName || "Mobile Device";
  return `${brand}${model}`.trim();
}

export function getAppVersion(): string {
  const version = Constants.expoConfig?.version || "1.0.0";
  const code = Constants.expoConfig?.android?.versionCode ?? "";
  return code ? `${version} (${code})` : version;
}

export async function getDeviceHeaders(): Promise<Record<string, string>> {
  const deviceId = await getDeviceId();
  const deviceName = getDeviceName();
  const appVersion = getAppVersion();

  return {
    "X-Device-Id": deviceId,
    "X-Device-Name": deviceName,
    "X-Platform": Platform.OS,
    "X-App-Version": appVersion,
  };
}
