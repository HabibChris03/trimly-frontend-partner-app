import { TutorialStep } from "@/components/barber/PageTutorialModal";

export const BARBER_DASHBOARD_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Dashboard & Live Shop Controls 💈",
  subtitle: "Every button on your Dashboard screen",
  steps: [
    {
      title: "1. Shop Profile & Greeting Header",
      badge: "Dashboard • Top Left",
      icon: "person-circle-outline",
      route: "/(barbers)",
      spotZone: "top-left",
      actionLabel: "Your Shop Profile",
      description:
        "Tap your avatar or shop name at the top-left to open your barber profile.",
    },
    {
      title: "2. Notifications Bell Button",
      badge: "Dashboard • Top Right",
      icon: "notifications-outline",
      route: "/(barbers)",
      spotZone: "top-right-bell",
      actionLabel: "New Bookings & Alerts",
      description:
        "Tap the bell button to see incoming client bookings and salon invitations.",
    },
    {
      title: "3. Tutorial Help (?) Button",
      badge: "Dashboard • Top Right",
      icon: "help-circle-outline",
      route: "/(barbers)",
      spotZone: "top-right-help",
      actionLabel: "Replay Guide",
      description:
        "Tap this '?' button anytime to replay this interactive button guide.",
    },
    {
      title: "4. Auto-Confirm Bookings Switch",
      badge: "Dashboard • Automation",
      icon: "flash-outline",
      route: "/(barbers)",
      spotZone: "hero-banner",
      actionLabel: "Toggle Auto-Confirm ON/OFF",
      description:
        "Turn Auto-Confirm ON for instant client bookings, or OFF to approve each request manually.",
    },
    {
      title: "5. Today's Live Revenue, Cuts & Stars",
      badge: "Dashboard • Stats Row",
      icon: "stats-chart-outline",
      route: "/(barbers)",
      spotZone: "horizontal-cards",
      actionLabel: "Revenue • Cuts • Rating",
      description:
        "See today's total money earned in FCFA, completed haircuts, and your verified star rating.",
    },
    {
      title: "6. Salon Chairs Capacity & 'Manage'",
      badge: "Dashboard • Chairs",
      icon: "business-outline",
      route: "/(barbers)",
      spotZone: "style-pills",
      actionLabel: "Active Chairs • Tap Manage",
      description:
        "Shows your active styling chairs count. Tap 'Manage' to change how many chairs can be booked at once.",
    },
    {
      title: "7. Today's Agenda & '+ Add New' Service",
      badge: "Dashboard • Agenda & Menu",
      icon: "calendar-outline",
      route: "/(barbers)",
      spotZone: "main-list",
      actionLabel: "Client Cards & '+ Add New'",
      description:
        "Tap any client card to see their phone number and start cutting, or scroll down and tap '+ Add New' to add haircuts.",
    },
  ],
};

export const BOOKINGS_SCHEDULE_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Navigation Bar & Schedule Queue 📅",
  subtitle: "Every button on the Bottom Bar & Schedule screen",
  steps: [
    {
      title: "8. Dashboard Tab (Bottom Nav Bar)",
      badge: "Bottom Bar • Tab 1",
      icon: "home-outline",
      route: "/(barbers)",
      spotZone: "nav-tab-1",
      actionLabel: "Dashboard Tab",
      description:
        "Tap the Home icon at the bottom-left anytime to return to your main dashboard.",
    },
    {
      title: "9. Schedule Tab (Bottom Nav Bar)",
      badge: "Bottom Bar • Tab 2",
      icon: "calendar-outline",
      route: "/(barbers)/bookings",
      spotZone: "nav-tab-2",
      actionLabel: "Schedule & Queue Tab",
      description:
        "Tap the Calendar icon on the bottom bar to open your live client queue.",
    },
    {
      title: "10. Refresh & Work Hours Buttons",
      badge: "Schedule • Top Right",
      icon: "time-outline",
      route: "/(barbers)/bookings",
      spotZone: "top-right-settings",
      actionLabel: "Refresh & Work Hours",
      description:
        "Tap the refresh button to sync bookings or the clock icon to set your opening hours.",
    },
    {
      title: "11. Search & Status Filter Pills",
      badge: "Schedule • Filters",
      icon: "funnel-outline",
      route: "/(barbers)/bookings",
      spotZone: "search-bar",
      actionLabel: "All • Upcoming • In Chair • Completed",
      description:
        "Search any client by name or tap the status pills to filter your daily queue.",
    },
    {
      title: "12. Accept, Enter 4-Digit PIN & Finish Cut",
      badge: "Schedule • Client Card",
      icon: "key-outline",
      route: "/(barbers)/bookings",
      spotZone: "main-list",
      actionLabel: "Accept -> Enter PIN -> Finish Cut",
      description:
        "Tap Accept, enter the client's 4-digit Arrival PIN when they sit down, and tap Finish when done to get paid!",
    },
  ],
};

export const BARBER_EARNINGS_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Earnings & Mobile Money Payouts 💰",
  subtitle: "Every button on your Earnings screen",
  steps: [
    {
      title: "13. Earnings Tab (Bottom Nav Bar)",
      badge: "Bottom Bar • Tab 3",
      icon: "stats-chart-outline",
      route: "/(barbers)/earnings",
      spotZone: "nav-tab-3",
      actionLabel: "Earnings & Payouts Tab",
      description:
        "Tap the Chart icon on the bottom bar to check your wallet balance and withdraw cash.",
    },
    {
      title: "14. Statement & Export Button",
      badge: "Earnings • Top Right",
      icon: "document-text-outline",
      route: "/(barbers)/earnings",
      spotZone: "top-right-help",
      actionLabel: "Financial Statement",
      description:
        "Tap the document icon at the top-right to view or download your full payout statement.",
    },
    {
      title: "15. Period Filter Tabs (Today / Week / Month)",
      badge: "Earnings • Time Filter",
      icon: "calendar-number-outline",
      route: "/(barbers)/earnings",
      spotZone: "search-bar",
      actionLabel: "Today • Week • Month • All",
      description:
        "Tap any period button to see how much money you earned today, this week, or this month.",
    },
    {
      title: "16. Available Balance & 'Request Withdrawal'",
      badge: "Earnings • Cashout",
      icon: "cash-outline",
      route: "/(barbers)/earnings",
      spotZone: "hero-banner",
      actionLabel: "Withdraw to MTN MoMo / Orange",
      description:
        "Tap 'Request Withdrawal' on your balance card to send money straight to your MTN MoMo or Orange Money phone!",
    },
  ],
};

export const MANAGE_SERVICES_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Services Menu & FCFA Pricing ✂️",
  subtitle: "Every button on the Manage Services page",
  steps: [
    {
      title: "17. Primary Hairstyles vs Extra Add-ons Tabs",
      badge: "Services • Top Tabs",
      icon: "layers-outline",
      route: "/Pages/manage-services",
      spotZone: "search-bar",
      actionLabel: "Hairstyles / Extra Add-ons",
      description:
        "Switch between main haircuts (which reserve calendar slots) and quick add-ons like beard oil.",
    },
    {
      title: "18. Add Service, Duration & FCFA Price",
      badge: "Services • Creator",
      icon: "add-circle-outline",
      route: "/Pages/manage-services",
      spotZone: "main-list",
      actionLabel: "+ Add Cut • Duration • Price • Photo",
      description:
        "Tap '+ Add New' to pick a category, set cut duration (15m–4h), set FCFA price, and upload a photo.",
    },
  ],
};

export const AVAILABILITY_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Work Hours & Days Off ⏰",
  subtitle: "Every button on the Availability page",
  steps: [
    {
      title: "19. Open/Close Hours, Breaks & Days Off",
      badge: "Availability • Schedule",
      icon: "time-outline",
      route: "/Pages/availability",
      spotZone: "hero-banner",
      actionLabel: "Toggle Days ON/OFF & Set Hours",
      description:
        "Toggle any day ON or OFF, tap the time boxes to set opening/closing hours, or add lunch breaks.",
    },
  ],
};

export const PORTFOLIO_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Haircut Portfolio & Showcase 📸",
  subtitle: "Every button on the Portfolio page",
  steps: [
    {
      title: "20. Upload Fresh Haircut Photos",
      badge: "Portfolio • Upload",
      icon: "camera-outline",
      route: "/Pages/portfolio",
      spotZone: "hero-banner",
      actionLabel: "+ Add Photo from Camera/Gallery",
      description:
        "Tap the upload button to post HD photos of your fades and braids so clients can book that exact look.",
    },
  ],
};

export const SALON_MANAGEMENT_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Salon Chairs, Storefront & Amenities 🏢",
  subtitle: "Every button on the Salon Management page",
  steps: [
    {
      title: "21. Multi-Chair Switch & Working Chairs Count",
      badge: "Salon • Capacity",
      icon: "grid-outline",
      route: "/Pages/salon-management",
      spotZone: "hero-banner",
      actionLabel: "Set Working Chairs & Storefront Photo",
      description:
        "Set your active styling chairs count, upload your shop storefront photo, and select perks like AC & WiFi.",
    },
  ],
};

export const MANAGE_STAFF_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Staff Invites & Barber Roster 👥",
  subtitle: "Every button on the Manage Staff page",
  steps: [
    {
      title: "22. Search Barbers & Send Official Invites",
      badge: "Staff • Recruitment",
      icon: "person-add-outline",
      route: "/Pages/manage-staff",
      spotZone: "hero-banner",
      actionLabel: "Invite Stylists & Set Duty Status",
      description:
        "Search registered barbers to send salon invitations, and toggle your team's status between Active, On Break, or Off Duty.",
    },
  ],
};

export const PARTNER_PROFILE_SETTINGS_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Profile, Salon Mode & Preferences ⚙️",
  subtitle: "Every button on your Profile & Settings tab",
  steps: [
    {
      title: "23. Profile Tab (Bottom Nav Bar)",
      badge: "Bottom Bar • Tab 4",
      icon: "person-outline",
      route: "/(barbers)/profile",
      spotZone: "nav-tab-4",
      actionLabel: "Profile & Operations Tab",
      description:
        "Tap the Person icon at the bottom-right to open your shop tools, salon invites, and settings.",
    },
    {
      title: "24. Shop Photo, Mode Switch & 'Join a Salon'",
      badge: "Profile • Top Card",
      icon: "business-outline",
      route: "/(barbers)/profile",
      spotZone: "hero-banner",
      actionLabel: "Avatar • Solo/Salon Mode • Join Salon",
      description:
        "Tap your photo to update it instantly, switch between Solo Barber and Multi-Chair Salon, or accept an invite to Join a Salon.",
    },
    {
      title: "25. Language, Dark Mode, Updates & Replay Tutorials",
      badge: "Profile • Preferences",
      icon: "play-circle-outline",
      route: "/(barbers)/profile",
      spotZone: "main-list",
      actionLabel: "Language • Updates • Replay Tutorials",
      description:
        "Switch between English and French, check for app updates, chat with Admin Support, or tap 'Replay App Tutorials' anytime!",
    },
  ],
};

export const FULL_BARBER_APP_TOUR: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Complete Partner App Tour 🚀",
  subtitle: "Every button and screen shown step-by-step",
  steps: [
    ...BARBER_DASHBOARD_TUTORIAL.steps,
    ...BOOKINGS_SCHEDULE_TUTORIAL.steps,
    ...BARBER_EARNINGS_TUTORIAL.steps,
    ...MANAGE_SERVICES_TUTORIAL.steps,
    ...AVAILABILITY_TUTORIAL.steps,
    ...PORTFOLIO_TUTORIAL.steps,
    ...SALON_MANAGEMENT_TUTORIAL.steps,
    ...MANAGE_STAFF_TUTORIAL.steps,
    ...PARTNER_PROFILE_SETTINGS_TUTORIAL.steps,
    {
      title: "26. You're Ready! Back to Dashboard",
      badge: "Tour Complete",
      icon: "checkmark-circle-outline",
      route: "/(barbers)",
      spotZone: "nav-tab-1",
      actionLabel: "Start Running Your Shop!",
      description:
        "You now know every single button in Trimly Partner! Tap Finish to start growing your business.",
      tip: "Replay anytime from Profile -> Preferences -> Replay App Tutorials.",
    },
  ],
};
