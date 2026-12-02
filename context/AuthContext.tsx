import React, { createContext, useContext, useEffect, useState } from "react";
import { AppState, AppStateStatus } from "react-native";
import { authService, LoginResponse, UserCreateInput, UserRead } from "@/services/authService";
import { setAuthToken, getStoredAuthToken, onSessionRevokedAnotherDevice } from "@/services/api";
import { websocketService } from "@/services/websocketService";
import { notificationService } from "@/services/notificationService";

interface AuthContextType {
  user: UserRead | null;
  token: string | null;
  role: "client" | "barber" | "salon" | string;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<LoginResponse>;
  loginWithGoogle: (token: string, role?: string, accessToken?: string) => Promise<LoginResponse>;
  signup: (data: UserCreateInput) => Promise<UserRead>;
  logout: () => void;
  refreshUser: () => Promise<void>;
  updateUser: (data: Partial<UserRead>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function normalizeUser(data: any): UserRead | null {
  if (!data) return null;
  const raw = data.user || data;
  if (!raw || typeof raw !== "object") return null;
  return {
    id: raw.id,
    email: raw.email || "",
    role: raw.role || "client",
    name: raw.name || null,
    phone: raw.phone || null,
    city: raw.city || null,
    logo_url: raw.logo_url || raw.avatar_url || null,
    avatar_url: raw.avatar_url || raw.logo_url || null,
    about_us: raw.about_us || null,
    capacity: raw.capacity ?? raw.working_chairs ?? null,
    working_chairs: raw.working_chairs ?? raw.capacity ?? null,
    latitude: raw.latitude || null,
    longitude: raw.longitude || null,
    parent_salon_id: raw.parent_salon_id || null,
    parent_salon_name: raw.parent_salon_name || null,
    parent_salon_phone: raw.parent_salon_phone || null,
    staff_title: raw.staff_title || null,
    staff_status: raw.staff_status || "Active",
    is_sub_barber: Boolean(
      !(
        raw.role === "salon" ||
        raw.is_manager ||
        (raw.has_admin_rights !== undefined ? Boolean(raw.has_admin_rights) : raw.role === "salon")
      ) && (raw.parent_salon_id || raw.is_sub_barber)
    ),
    is_manager: Boolean(raw.is_manager),
    is_lead: Boolean(raw.is_lead),
    has_admin_rights: raw.has_admin_rights !== undefined ? Boolean(raw.has_admin_rights) : (raw.role === "salon"),
    account_status: raw.account_status || "active",
    created_at: raw.created_at,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserRead | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Check if saved token is in storage and fetch user data
  const refreshUser = async () => {
    try {
      const savedToken = await getStoredAuthToken();
      if (savedToken) {
        setToken(savedToken);
        await setAuthToken(savedToken);
        const userData = await authService.getMe();
        const parsed = normalizeUser(userData);
        if (parsed?.role === "client") {
          setUser(null);
          setToken(null);
          await setAuthToken(null);
          return;
        }
        setUser(parsed);
        websocketService.connect();
        notificationService.registerForPushNotificationsAsync().catch(() => null);
      } else {
        setUser(null);
        setToken(null);
      }
    } catch (e: any) {
      // Only clear stored token on explicit 401 Unauthorized (expired or revoked session)
      // Never wipe credentials on network errors or transient server timeouts
      const isAuthError = e?.status === 401 || String(e?.message || "").includes("401");
      if (isAuthError) {
        setUser(null);
        setToken(null);
        await setAuthToken(null);
      } else {
        // Network timeout / offline: keep user state and credentials intact
        console.warn("Network error during session refresh; retaining local credentials.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
    const unsubscribe = onSessionRevokedAnotherDevice(() => {
      logout();
    });

    // Active heartbeat check (every 60s while logged in to prevent server saturation)
    const heartbeatInterval = setInterval(() => {
      if (token) {
        authService.checkSession().catch(() => null);
      }
    }, 60000);

    // WhatsApp-style app focus / resume check (runs immediately when user opens/returns to app)
    const appStateSub = AppState.addEventListener("change", (nextState: AppStateStatus) => {
      if (nextState === "active" && token) {
        authService.checkSession().catch(() => null);
      }
    });

    return () => {
      unsubscribe();
      clearInterval(heartbeatInterval);
      appStateSub.remove();
    };
  }, [token]);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const res = await authService.login(email, password);

      if (res?.user?.role === "client") {
        setUser(null);
        setToken(null);
        await setAuthToken(null);
        throw new Error("This account is registered as a client. Please use the Trimly Client app to log in.");
      }

      setToken(res.access_token);
      await setAuthToken(res.access_token);

      if (res.user) {
        setUser(normalizeUser(res.user));
      }

      // Fetch fresh full user profile
      try {
        const userData = await authService.getMe();
        const parsed = normalizeUser(userData);
        if (parsed?.role === "client") {
          setUser(null);
          setToken(null);
          await setAuthToken(null);
          throw new Error("This account is registered as a client. Please use the Trimly Client app to log in.");
        }
        if (parsed) setUser(parsed);
      } catch (err: any) {
        if (err?.message?.includes("client")) throw err;
        // Keep login response user if getMe fails temporarily
      }

      websocketService.connect();
      notificationService.registerForPushNotificationsAsync().catch(() => null);
      return res;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (data: UserCreateInput) => {
    setIsLoading(true);
    try {
      const newUser = await authService.signup(data);
      const parsedNewUser = normalizeUser(newUser);
      // Automatically login after signup
      try {
        const res = await authService.login(data.email, data.password);
        setToken(res.access_token);
        await setAuthToken(res.access_token);
        const freshUser = await authService.getMe().catch(() => null);
        const baseParsed = normalizeUser(freshUser) || normalizeUser(res.user) || parsedNewUser;
        if (data.is_sub_barber && baseParsed) {
          baseParsed.is_sub_barber = true;
          baseParsed.parent_salon_id = data.parent_salon_id || baseParsed.parent_salon_id || 4;
          baseParsed.staff_title = data.staff_title || "Staff Barber";
        }
        setUser(baseParsed);
        websocketService.connect();
        notificationService.registerForPushNotificationsAsync().catch(() => null);
      } catch (loginErr) {
        if (data.is_sub_barber && parsedNewUser) {
          parsedNewUser.is_sub_barber = true;
          parsedNewUser.parent_salon_id = data.parent_salon_id || parsedNewUser.parent_salon_id || 4;
          parsedNewUser.staff_title = data.staff_title || "Staff Barber";
        }
        setUser(parsedNewUser);
      }
      return parsedNewUser || (newUser as UserRead);
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (googleToken: string, userRole: string = "barber", accessToken?: string) => {
    setIsLoading(true);
    try {
      const res = await authService.loginWithGoogle(googleToken, userRole, accessToken);

      if (res?.user?.role === "client") {
        setUser(null);
        setToken(null);
        await setAuthToken(null);
        throw new Error("This account is registered as a client. Please use the Trimly Client app to log in.");
      }

      setToken(res.access_token);
      await setAuthToken(res.access_token);

      if (res.user) {
        setUser(normalizeUser(res.user));
      }

      try {
        const userData = await authService.getMe();
        const parsed = normalizeUser(userData);
        if (parsed?.role === "client") {
          setUser(null);
          setToken(null);
          await setAuthToken(null);
          throw new Error("This account is registered as a client. Please use the Trimly Client app to log in.");
        }
        if (parsed) setUser(parsed);
      } catch (err: any) {
        if (err?.message?.includes("client")) throw err;
        // Fallback to response user
      }

      websocketService.connect();
      notificationService.registerForPushNotificationsAsync().catch(() => null);
      return res;
    } finally {
      setIsLoading(false);
    }
  };

  const updateUser = (data: Partial<UserRead>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : (data as UserRead)));
  };

  const logout = () => {
    websocketService.disconnect();
    authService.logout();
    setToken(null);
    setUser(null);
  };

  const role = user?.role || "client";

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        isLoading,
        login,
        loginWithGoogle,
        signup,
        logout,
        refreshUser,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
