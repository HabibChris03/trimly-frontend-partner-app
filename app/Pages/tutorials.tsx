import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import useColors from "@/hooks/usecolor";
import { useLanguage } from "@/context/LanguageContext";
import PageTutorialModal, {
  TutorialStep,
  resetAllBarberTutorials,
  startBarberAppTour,
} from "@/components/barber/PageTutorialModal";
import {
  BARBER_DASHBOARD_TUTORIAL,
  MANAGE_SERVICES_TUTORIAL,
  SALON_MANAGEMENT_TUTORIAL,
  MANAGE_STAFF_TUTORIAL,
  BARBER_EARNINGS_TUTORIAL,
  BOOKINGS_SCHEDULE_TUTORIAL,
  AVAILABILITY_TUTORIAL,
  PORTFOLIO_TUTORIAL,
  PARTNER_PROFILE_SETTINGS_TUTORIAL,
  FULL_BARBER_APP_TOUR,
} from "@/constants/barberTutorials";

interface TutorialCategory {
  key: string;
  titleEn: string;
  titleFr: string;
  descEn: string;
  descFr: string;
  icon: keyof typeof Ionicons.glyphMap;
  badgeEn: string;
  badgeFr: string;
  tutorialData: {
    title: string;
    subtitle: string;
    steps: TutorialStep[];
  };
}

const PARTNER_TUTORIALS: TutorialCategory[] = [
  {
    key: "partner_full_tour",
    titleEn: "Full Partner App Tour (All Buttons & Pages)",
    titleFr: "Visite Complète Partenaire (Tous les Boutons)",
    descEn: "Navigates across every screen and points directly at every button and bottom tab.",
    descFr: "Navigue sur chaque page et pointe directement sur chaque bouton et la barre du bas.",
    icon: "compass-outline",
    badgeEn: "Complete Tour",
    badgeFr: "Visite Complète",
    tutorialData: FULL_BARBER_APP_TOUR,
  },
  {
    key: "partner_dashboard",
    titleEn: "Dashboard & Live Operations",
    titleFr: "Tableau de Bord & Opérations en Direct",
    descEn: "Live revenue, today's client line-up, salon capacity, and 1-tap auto-confirm toggle.",
    descFr: "Revenus en direct, file d'attente du jour, capacité du salon et confirmation auto.",
    icon: "stats-chart-outline",
    badgeEn: "Core Hub",
    badgeFr: "Centre Principal",
    tutorialData: BARBER_DASHBOARD_TUTORIAL,
  },
  {
    key: "partner_bookings",
    titleEn: "Appointments & Chair Queue",
    titleFr: "Rendez-vous & File des Fauteuils",
    descEn: "Accept bookings, verify client arrival codes, start cuts, and finish service to get paid.",
    descFr: "Acceptez les réservations, vérifiez le code d'arrivée, démarrez la coupe et recevez votre paiement.",
    icon: "calendar-outline",
    badgeEn: "Client Queue",
    badgeFr: "File d'attente",
    tutorialData: BOOKINGS_SCHEDULE_TUTORIAL,
  },
  {
    key: "partner_earnings",
    titleEn: "Earnings & Mobile Money Cashout",
    titleFr: "Revenus & Retraits Mobile Money",
    descEn: "Track gross revenue, available wallet balance, and withdraw directly to MTN MoMo or Orange Money.",
    descFr: "Suivez vos gains, le solde disponible et retirez directement vers MTN MoMo ou Orange Money.",
    icon: "cash-outline",
    badgeEn: "Fast Payouts",
    badgeFr: "Paiements Rapides",
    tutorialData: BARBER_EARNINGS_TUTORIAL,
  },
  {
    key: "partner_services",
    titleEn: "Services, Fades & FCFA Pricing",
    titleFr: "Services, Coupes & Tarifs FCFA",
    descEn: "Set custom cut durations, FCFA price tags, categories, and showcase haircut photos.",
    descFr: "Configurez les durées de coupe, les prix en FCFA, les catégories et les photos vitrine.",
    icon: "cut-outline",
    badgeEn: "Menu Catalog",
    badgeFr: "Catalogue Menu",
    tutorialData: MANAGE_SERVICES_TUTORIAL,
  },
  {
    key: "partner_availability",
    titleEn: "Work Hours & Days Off",
    titleFr: "Horaires d'Ouverture & Jours de Repos",
    descEn: "Set opening & closing times, lunch breaks, off-days, and instant emergency closed switch.",
    descFr: "Définissez les heures d'ouverture, pauses déjeuner, jours de congé et fermeture d'urgence.",
    icon: "time-outline",
    badgeEn: "Schedule Control",
    badgeFr: "Gestion Horaires",
    tutorialData: AVAILABILITY_TUTORIAL,
  },
  {
    key: "partner_portfolio",
    titleEn: "Portfolio & Cut Showcase",
    titleFr: "Portfolio & Vitrine de Coupes",
    descEn: "Upload high-definition photos of fresh fades and braids to attract 3x more clients.",
    descFr: "Publiez des photos HD de vos coupes pour attirer 3 fois plus de clients.",
    icon: "camera-outline",
    badgeEn: "Visual Lookbook",
    badgeFr: "Lookbook Visuel",
    tutorialData: PORTFOLIO_TUTORIAL,
  },
  {
    key: "partner_salon",
    titleEn: "Salon Chairs & Storefront",
    titleFr: "Fauteuils & Devanture du Salon",
    descEn: "Manage multi-chair capacity, shop logo, storefront photos, and amenities (AC, VIP).",
    descFr: "Gérez le nombre de fauteuils, le logo, les photos de façade et les commodités (Clim, VIP).",
    icon: "business-outline",
    badgeEn: "Salon Lounge",
    badgeFr: "Espace Salon",
    tutorialData: SALON_MANAGEMENT_TUTORIAL,
  },
  {
    key: "partner_staff",
    titleEn: "Staff Stylists & Team Roster",
    titleFr: "Équipe de Coiffeurs & Recrutement",
    descEn: "Send official invitations to barbers, manage active duty status, and draft contracts.",
    descFr: "Envoyez des invitations officielles aux barbiers, gérez les présences et les statuts.",
    icon: "people-outline",
    badgeEn: "Team Roster",
    badgeFr: "Gestion Équipe",
    tutorialData: MANAGE_STAFF_TUTORIAL,
  },
  {
    key: "partner_profile",
    titleEn: "Profile, Duty Status & Settings",
    titleFr: "Profil, Statut de Service & Paramètres",
    descEn: "Switch active/break/off-duty status, join a salon, change language, or replay tutorials.",
    descFr: "Changez votre statut de service, rejoignez un salon, changez la langue ou relancez les guides.",
    icon: "person-circle-outline",
    badgeEn: "Settings",
    badgeFr: "Paramètres",
    tutorialData: PARTNER_PROFILE_SETTINGS_TUTORIAL,
  },
];

export default function PartnerTutorialsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { language } = useLanguage();
  const isFr = language === "fr";

  const [activeTutorial, setActiveTutorial] = useState<TutorialCategory | null>(
    null
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={["top", "left", "right"]}
    >
      {/* Top Header */}
      <View
        style={[
          styles.headerRow,
          {
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          style={[
            styles.backButton,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Ionicons name="arrow-back" size={20} color={colors.primaryText} />
        </TouchableOpacity>

        <View style={{ flex: 1, marginHorizontal: 12 }}>
          <Text style={[styles.headerTitle, { color: colors.primaryText }]}>
            {isFr ? "Guide des Fonctionnalités" : "Partner Operations Playbook"}
          </Text>
          <Text
            style={[styles.headerSubtitle, { color: colors.secondaryText }]}
          >
            {isFr
              ? "Tutoriels simples pour maîtriser votre salon"
              : "Simple 1-2-3 guides to grow your barber business"}
          </Text>
        </View>

        <View
          style={[
            styles.badgePill,
            {
              backgroundColor: colors.brandSoft,
              borderColor: colors.brandBorder,
            },
          ]}
        >
          <Ionicons name="sparkles" size={12} color={colors.brand} />
          <Text style={[styles.badgePillText, { color: colors.brand }]}>
            {isFr ? "8 Guides" : "8 Guides"}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Intro Callout Banner */}
        <View
          style={[
            styles.heroCallout,
            {
              backgroundColor: colors.card,
              borderColor: colors.brandBorder,
            },
          ]}
        >
          <View
            style={[
              styles.heroIconBox,
              { backgroundColor: colors.brandSoft },
            ]}
          >
            <Ionicons name="school" size={28} color={colors.brand} />
          </View>
          <View style={{ flex: 1 }}>
            <Text
              style={[styles.heroCalloutTitle, { color: colors.primaryText }]}
            >
              {isFr
                ? "Facile comme bonjour ✂️"
                : "Simple as 1-2-3 ✂️"}
            </Text>
            <Text
              style={[
                styles.heroCalloutDesc,
                { color: colors.secondaryText },
              ]}
            >
              {isFr
                ? "Chaque guide est conçu pour être compris en 30 secondes. Cliquez sur n'importe quel module pour lancer une démonstration interactive pas-à-pas."
                : "Every guide is crafted so anyone can master it in 30 seconds. Tap any feature card below to start an interactive visual walkthrough."}
            </Text>

            <TouchableOpacity
              activeOpacity={0.85}
              onPress={async () => {
                await resetAllBarberTutorials();
                startBarberAppTour(FULL_BARBER_APP_TOUR);
              }}
              style={{
                marginTop: 12,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 7,
                paddingVertical: 10,
                paddingHorizontal: 14,
                borderRadius: 12,
                backgroundColor: colors.brand,
              }}
            >
              <Ionicons name="refresh-circle" size={18} color="#1C1E1B" />
              <Text style={{ fontSize: 12.5, fontWeight: "800", color: "#1C1E1B" }}>
                {isFr
                  ? "Lancer la Visite Complète (Tous les Boutons)"
                  : "Start Full App Pointer Tour (All Buttons)"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section Header */}
        <Text style={[styles.sectionTitle, { color: colors.secondaryText }]}>
          {isFr ? "GUIDES DE GESTION DISPONIBLES" : "AVAILABLE PARTNER GUIDES"}
        </Text>

        {/* List of Tutorial Cards */}
        {PARTNER_TUTORIALS.map((cat) => {
          return (
            <TouchableOpacity
              key={cat.key}
              activeOpacity={0.88}
              onPress={() => startBarberAppTour(cat.tutorialData)}
              style={[
                styles.card,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.secondarySurface },
                ]}
              >
                <Ionicons name={cat.icon} size={24} color={colors.brand} />
              </View>

              <View style={{ flex: 1, marginHorizontal: 12 }}>
                <View style={styles.cardTopMeta}>
                  <Text
                    style={[styles.cardTitle, { color: colors.primaryText }]}
                  >
                    {isFr ? cat.titleFr : cat.titleEn}
                  </Text>
                </View>

                <Text
                  style={[
                    styles.cardDescription,
                    { color: colors.secondaryText },
                  ]}
                  numberOfLines={2}
                >
                  {isFr ? cat.descFr : cat.descEn}
                </Text>

                <View style={styles.cardFooter}>
                  <View
                    style={[
                      styles.stepCountBadge,
                      {
                        backgroundColor: colors.secondarySurface,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <Ionicons
                      name="layers-outline"
                      size={11}
                      color={colors.secondaryText}
                    />
                    <Text
                      style={[
                        styles.stepCountText,
                        { color: colors.secondaryText },
                      ]}
                    >
                      {cat.tutorialData.steps.length}{" "}
                      {isFr ? "Étapes" : "Steps"}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.categoryBadge,
                      {
                        backgroundColor: colors.brandSoft,
                        borderColor: colors.brandBorder,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryBadgeText,
                        { color: colors.brand },
                      ]}
                    >
                      {isFr ? cat.badgeFr : cat.badgeEn}
                    </Text>
                  </View>
                </View>
              </View>

              <View
                style={[
                  styles.playButtonPill,
                  { backgroundColor: colors.brand },
                ]}
              >
                <Ionicons name="play" size={14} color="#1C1E1B" />
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Interactive Modal when user taps any card */}
      {activeTutorial && (
        <PageTutorialModal
          visible={!!activeTutorial}
          autoTrigger={false}
          screenKey={activeTutorial.key}
          title={activeTutorial.tutorialData.title}
          subtitle={activeTutorial.tutorialData.subtitle}
          steps={activeTutorial.tutorialData.steps}
          onClose={() => setActiveTutorial(null)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  badgePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
  },
  badgePillText: {
    fontSize: 11,
    fontWeight: "700",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  heroCallout: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 20,
    gap: 14,
  },
  heroIconBox: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  heroCalloutTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },
  heroCalloutDesc: {
    fontSize: 12.5,
    lineHeight: 17,
  },
  sectionTitle: {
    fontSize: 11.5,
    fontWeight: "800",
    letterSpacing: 0.8,
    marginBottom: 12,
    marginLeft: 4,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  cardTopMeta: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardTitle: {
    fontSize: 14.5,
    fontWeight: "700",
  },
  cardDescription: {
    fontSize: 12,
    lineHeight: 16,
    marginTop: 3,
  },
  cardFooter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 8,
  },
  stepCountBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
  },
  stepCountText: {
    fontSize: 10.5,
    fontWeight: "600",
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
  },
  categoryBadgeText: {
    fontSize: 10.5,
    fontWeight: "700",
  },
  playButtonPill: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
