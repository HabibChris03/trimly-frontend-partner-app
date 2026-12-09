import React from "react";
import {
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter, useSegments } from "expo-router";
import { useTheme } from "@/context/ThemeContext";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";

const appLogo = require("@/assets/images/logo.png");

export const DESKTOP_BREAKPOINT = 900;

export function useIsDesktopWeb(): boolean {
  const { width } = useWindowDimensions();
  return Platform.OS === "web" && width >= DESKTOP_BREAKPOINT;
}

interface NavItem {
  label: string;
  labelFr: string;
  icon: keyof typeof Ionicons.glyphMap;
  activeIcon: keyof typeof Ionicons.glyphMap;
  route: string;
  matchPaths: string[];
}

const PARTNER_NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    labelFr: "Tableau de bord",
    icon: "home-outline",
    activeIcon: "home",
    route: "/(barbers)",
    matchPaths: ["/", "/(barbers)", "/(barbers)/index"],
  },
  {
    label: "Schedule & Bookings",
    labelFr: "Planning & RDV",
    icon: "calendar-outline",
    activeIcon: "calendar",
    route: "/(barbers)/bookings",
    matchPaths: ["/bookings", "/(barbers)/bookings"],
  },
  {
    label: "Earnings",
    labelFr: "Revenus",
    icon: "stats-chart-outline",
    activeIcon: "stats-chart",
    route: "/(barbers)/earnings",
    matchPaths: ["/earnings", "/(barbers)/earnings"],
  },
  {
    label: "Availability",
    labelFr: "Disponibilités",
    icon: "time-outline",
    activeIcon: "time",
    route: "/Pages/availability",
    matchPaths: ["/Pages/availability", "/(barbers)/availability"],
  },
  {
    label: "Services",
    labelFr: "Services",
    icon: "cut-outline",
    activeIcon: "cut",
    route: "/Pages/manage-services",
    matchPaths: ["/Pages/manage-services"],
  },
  {
    label: "Portfolio",
    labelFr: "Portfolio",
    icon: "images-outline",
    activeIcon: "images",
    route: "/Pages/portfolio",
    matchPaths: ["/Pages/portfolio", "/(barbers)/portfolio"],
  },
  {
    label: "Profile & Settings",
    labelFr: "Profil & Paramètres",
    icon: "person-outline",
    activeIcon: "person",
    route: "/(barbers)/profile",
    matchPaths: ["/profile", "/(barbers)/profile", "/Pages/edit-profile", "/Pages/salon-management"],
  },
];

const SUB_BARBER_NAV_ITEMS: NavItem[] = [
  {
    label: "My Bookings",
    labelFr: "Mes Rendez-vous",
    icon: "calendar-outline",
    activeIcon: "calendar",
    route: "/(sub-barber)/bookings",
    matchPaths: ["/bookings", "/(sub-barber)/bookings"],
  },
  {
    label: "My Services",
    labelFr: "Mes Services",
    icon: "cut-outline",
    activeIcon: "cut",
    route: "/(sub-barber)/services",
    matchPaths: ["/services", "/(sub-barber)/services"],
  },
  {
    label: "Portfolio",
    labelFr: "Portfolio",
    icon: "images-outline",
    activeIcon: "images",
    route: "/(sub-barber)/portfolio",
    matchPaths: ["/portfolio", "/(sub-barber)/portfolio"],
  },
  {
    label: "Profile",
    labelFr: "Profil",
    icon: "person-outline",
    activeIcon: "person",
    route: "/(sub-barber)/profile",
    matchPaths: ["/profile", "/(sub-barber)/profile"],
  },
];

export default function DesktopWebShell({ children }: { children: React.ReactNode }) {
  const isDesktop = useIsDesktopWeb();
  const { colors, isDark, toggleTheme } = useTheme();
  const { user, token, logout } = useAuth();
  const { language } = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const segments = useSegments();

  if (!isDesktop) {
    return <>{children}</>;
  }

  const isFullscreenRoute =
    segments[0] === "(auth)" ||
    segments[1] === "onboarding" ||
    segments[1] === "language-selection";

  if (isFullscreenRoute) {
    return (
      <View style={[styles.fullscreenContainer, { backgroundColor: colors.background }]}>
        <View style={styles.authCenteredBox}>{children}</View>
      </View>
    );
  }

  const isSalonOwnerOrManager = Boolean(
    user?.role === "salon" || (user as any)?.is_manager || (user as any)?.has_admin_rights
  );
  const isSubBarber = Boolean(
    !isSalonOwnerOrManager && (user?.parent_salon_id || (user as any)?.is_sub_barber)
  );
  const navItems = isSubBarber ? SUB_BARBER_NAV_ITEMS : PARTNER_NAV_ITEMS;

  const isNavActive = (item: NavItem) => {
    if (item.route === "/(barbers)") {
      return pathname === "/" || pathname === "/index" || pathname === "/(barbers)";
    }
    return item.matchPaths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  };

  return (
    <View style={[styles.desktopRoot, { backgroundColor: colors.background }]}>
      {/* Fixed Left Desktop Sidebar */}
      <View
        style={[
          styles.sidebar,
          {
            backgroundColor: colors.card,
            borderRightColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.replace((isSubBarber ? "/(sub-barber)/bookings" : "/(barbers)") as any)}
          style={styles.brandRow}
        >
          <Image source={appLogo} style={styles.logoImg} resizeMode="contain" />
          <View>
            <Text style={[styles.brandTitle, { color: colors.primaryText }]}>Trimly</Text>
            <Text style={[styles.brandSub, { color: colors.brand }]}>Partner Studio</Text>
          </View>
        </TouchableOpacity>

        <ScrollView style={styles.navScroll} showsVerticalScrollIndicator={false}>
          <Text style={[styles.navGroupLabel, { color: colors.secondaryText }]}>
            {language === "fr" ? "GESTION" : "WORKSPACE"}
          </Text>
          {navItems.map((item) => {
            const active = isNavActive(item);
            return (
              <TouchableOpacity
                key={item.route}
                activeOpacity={0.8}
                onPress={() => router.push(item.route as any)}
                style={[
                  styles.navItem,
                  active && {
                    backgroundColor: colors.brand,
                  },
                ]}
              >
                <Ionicons
                  name={active ? item.activeIcon : item.icon}
                  size={20}
                  color={active ? colors.onBrand : colors.secondaryText}
                />
                <Text
                  style={[
                    styles.navLabel,
                    {
                      color: active ? colors.onBrand : colors.primaryText,
                      fontWeight: active ? "800" : "600",
                    },
                  ]}
                >
                  {language === "fr" ? item.labelFr : item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={[styles.sidebarFooter, { borderTopColor: colors.border }]}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={toggleTheme}
            style={[
              styles.themeToggleBtn,
              { backgroundColor: colors.background, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name={isDark ? "sunny-outline" : "moon-outline"}
              size={17}
              color={colors.primaryText}
            />
            <Text style={[styles.themeToggleText, { color: colors.primaryText }]}>
              {isDark
                ? language === "fr"
                  ? "Mode Clair"
                  : "Light Mode"
                : language === "fr"
                ? "Mode Sombre"
                : "Dark Mode"}
            </Text>
          </TouchableOpacity>

          {token && user ? (
            <View
              style={[
                styles.userCard,
                { backgroundColor: colors.background, borderColor: colors.border },
              ]}
            >
              <View style={[styles.avatarCircle, { backgroundColor: colors.brand }]}>
                <Text style={[styles.avatarText, { color: colors.onBrand }]}>
                  {(user.name || user.email || "P").charAt(0).toUpperCase()}
                </Text>
              </View>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text numberOfLines={1} style={[styles.userName, { color: colors.primaryText }]}>
                  {user.name || user.email}
                </Text>
                <TouchableOpacity onPress={logout} activeOpacity={0.7}>
                  <Text style={styles.logoutLink}>
                    {language === "fr" ? "Déconnexion" : "Log Out"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => router.push("/(auth)/login")}
              style={[styles.signInBtn, { backgroundColor: colors.brand }]}
            >
              <Ionicons name="log-in-outline" size={18} color={colors.onBrand} />
              <Text style={[styles.signInBtnText, { color: colors.onBrand }]}>
                {language === "fr" ? "Se connecter" : "Sign In"}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Main Desktop Content Workspace */}
      <View style={[styles.mainArea, { backgroundColor: colors.background }]}>
        <View style={styles.contentWrapper}>{children}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  desktopRoot: {
    flex: 1,
    flexDirection: "row",
    width: "100%",
    height: "100%",
  },
  fullscreenContainer: {
    flex: 1,
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  authCenteredBox: {
    flex: 1,
    width: "100%",
    maxWidth: 520,
  },
  sidebar: {
    width: 260,
    height: "100%",
    borderRightWidth: 1,
    paddingHorizontal: 18,
    paddingTop: 24,
    paddingBottom: 20,
    justifyContent: "space-between",
  },
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 6,
    marginBottom: 26,
  },
  logoImg: {
    width: 38,
    height: 38,
    borderRadius: 10,
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: "900",
    letterSpacing: -0.4,
  },
  brandSub: {
    fontSize: 11,
    fontWeight: "700",
    marginTop: 1,
  },
  navScroll: {
    flex: 1,
  },
  navGroupLabel: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  navItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 6,
  },
  navLabel: {
    fontSize: 14,
  },
  sidebarFooter: {
    borderTopWidth: 1,
    paddingTop: 16,
    gap: 10,
  },
  themeToggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  themeToggleText: {
    fontSize: 13,
    fontWeight: "700",
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 10,
    borderRadius: 14,
    borderWidth: 1,
  },
  avatarCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "900",
  },
  userName: {
    fontSize: 13,
    fontWeight: "700",
  },
  logoutLink: {
    fontSize: 11,
    fontWeight: "700",
    color: "#EF4444",
    marginTop: 2,
  },
  signInBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 14,
  },
  signInBtnText: {
    fontSize: 14,
    fontWeight: "800",
  },
  mainArea: {
    flex: 1,
    height: "100%",
    alignItems: "center",
  },
  contentWrapper: {
    flex: 1,
    width: "100%",
    maxWidth: 1280,
  },
});
