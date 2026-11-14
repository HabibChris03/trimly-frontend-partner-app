import { TutorialStep } from "@/components/barber/PageTutorialModal";

export const BARBER_DASHBOARD_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Barber Dashboard Walkthrough 💈",
  subtitle: "Everything you need to run your daily barbershop operations",
  steps: [
    {
      title: "1. Auto-Confirm Bookings",
      badge: "Automation",
      icon: "flash-outline",
      gesture: "toggle",
      actionLabel: "⚡ Toggle Auto-Confirm ON",
      description:
        "Toggle Auto-Confirm ON for instant bookings, or turn it OFF to review new client appointment requests and manually Accept or Decline.",
      tip: "Turn this ON during your normal busy hours to let clients book seamlessly without waiting for your response.",
    },
    {
      title: "2. Today's Live Metrics",
      badge: "Real-Time Stats",
      icon: "stats-chart-outline",
      gesture: "tap",
      actionLabel: "📊 Today: 35,000 FCFA • 4.9★",
      description:
        "Track today's total revenue in FCFA, the number of haircuts completed, and your live verified star rating from client reviews.",
      tip: "Metrics update automatically every time you complete an appointment.",
    },
    {
      title: "3. Salon Lounge Capacity",
      badge: "Database Synced",
      icon: "business-outline",
      gesture: "tap",
      actionLabel: "💈 Manage: 4 Active Chairs",
      description:
        "Displays your active styling chairs count. This value is stored in the database to allow simultaneous bookings up to your declared capacity.",
      tip: "Tap 'Manage' anytime to adjust chair numbers when you add new stations or expand staff.",
    },
    {
      title: "4. Today's Agenda & Timeline",
      badge: "Appointments",
      icon: "calendar-outline",
      gesture: "tap",
      actionLabel: "📅 Open Client Card • 2:00 PM",
      description:
        "Your chronological daily schedule. See client names, requested cuts, scheduled times, and status badges (Completed, Current, Upcoming).",
      tip: "Tap on any client card to view contact details, phone number, and start the haircut session.",
    },
    {
      title: "5. Your Services Menu",
      badge: "Quick Management",
      icon: "cut-outline",
      gesture: "tap",
      actionLabel: "➕ Add New Haircut Service",
      description:
        "Quickly view, edit, or add new haircuts. Tap '+ Add New' to open the full-screen service creator with custom durations, photo showcase, and FCFA prices.",
      tip: "Setting accurate durations ensures calendar booking slots step by your exact service interval.",
    },
  ],
};

export const MANAGE_SERVICES_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Services & Pricing Guide ✂️",
  subtitle: "Build your hairstyle menu with custom durations and pricing",
  steps: [
    {
      title: "1. Hairstyles vs Extra Add-ons",
      badge: "Catalog Organization",
      icon: "layers-outline",
      gesture: "tap",
      actionLabel: "🗂️ Switch Tab: Primary / Add-ons",
      description:
        "Use the top tabs to separate primary hairstyles (which reserve calendar appointment slots) from quick extra add-ons (beard oil, face scrub).",
      tip: "Extra add-ons won't take up extra calendar time and can be added alongside primary cuts.",
    },
    {
      title: "2. Categories & Vector Icons",
      badge: "Browsing",
      icon: "pricetags-outline",
      gesture: "tap",
      actionLabel: "🏷️ Pick Category: Fades / Braids",
      description:
        "Organize cuts into Braids, Fades, Weaves, Silk Press, Beard, and more. Tap '+ Add New Category' to create custom categories that save to the database.",
      tip: "Clients can filter your menu by category when browsing your public profile.",
    },
    {
      title: "3. Barber-Controlled Duration",
      badge: "Calendar Partitioning",
      icon: "time-outline",
      gesture: "tap",
      actionLabel: "⏱️ Set Duration: 45 Mins",
      description:
        "You dictate the duration using 10 quick presets (15m to 4h) or fine-tuning steppers. Client booking slots on the calendar will step by this exact duration!",
      tip: "For long sessions like Knotless Braids, set 120m or 180m so your calendar is never double-booked.",
    },
    {
      title: "4. FCFA Pricing & Quick Shortcuts",
      badge: "Currency",
      icon: "cash-outline",
      gesture: "tap",
      actionLabel: "💵 Tap Price: 5,000 FCFA",
      description:
        "Set standard prices in FCFA with one-tap shortcuts (5,000 to 50,000 FCFA) or type any custom amount.",
      tip: "Competitive, transparent pricing increases conversion on the client discovery map.",
    },
    {
      title: "5. Showcase Design Photos",
      badge: "Visual Lookbook",
      icon: "camera-outline",
      gesture: "swipe",
      actionLabel: "📸 Upload HD Haircut Photo",
      description:
        "Upload high-definition photos of your cuts directly from your phone gallery. Photos are uploaded to Cloudinary and displayed to clients before booking.",
      tip: "Services with HD showcase photos receive significantly higher booking rates.",
    },
  ],
};

export const SALON_MANAGEMENT_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Salon Facilities & Chairs Guide 🏢",
  subtitle: "Configure your shop capacity, storefront photos, and branding",
  steps: [
    {
      title: "1. Multi-Chair Salon Switch",
      badge: "Business Type",
      icon: "business-outline",
      gesture: "toggle",
      actionLabel: "🔄 Toggle Multi-Chair Salon ON",
      description:
        "Toggle whether you operate as a multi-chair salon lounge or an independent solo barber shop.",
      tip: "Multi-chair salons can have multiple client appointments booked at the exact same hour.",
    },
    {
      title: "2. Working Chairs / Stations",
      badge: "Capacity Persistence",
      icon: "grid-outline",
      gesture: "tap",
      actionLabel: "💺 Set Active Chairs: 5",
      description:
        "Enter your active styling chairs count (e.g. 5). When saved, this persists into the database and syncs live with your Barber Dashboard.",
      tip: "The booking engine uses this capacity number to prevent overbooking your salon.",
    },
    {
      title: "3. Logo & Storefront Photo",
      badge: "Shop Branding",
      icon: "image-outline",
      gesture: "swipe",
      actionLabel: "🏪 Upload Shop Exterior Photo",
      description:
        "Upload your official business logo or capture a camera photo of your shop's exterior so clients easily recognize your establishment.",
      tip: "Clean storefront photos build trust with new first-time clients.",
    },
    {
      title: "4. Amenities & Atmosphere",
      badge: "Client Experience",
      icon: "sparkles-outline",
      gesture: "tap",
      actionLabel: "✨ Select Perks: AC • WiFi • VIP",
      description:
        "Describe your salon atmosphere, VIP lounges, air conditioning, complimentary drinks, and parking facilities.",
      tip: "Mentioning perks like free WiFi or VIP seating helps you stand out in search results.",
    },
  ],
};

export const MANAGE_STAFF_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Staff & Stylists Management Guide 👥",
  subtitle: "Build, invite, and manage your salon barber team",
  steps: [
    {
      title: "1. Search & Official Invites",
      badge: "Recruitment",
      icon: "person-add-outline",
      gesture: "tap",
      actionLabel: "📩 Send Official Invite Now",
      description:
        "Search registered barbers and stylists by name or phone. Tap 'Send Official Invite Now' to dispatch in-app push notifications and email invitations.",
      tip: "If you're not ready to notify them yet, choose 'Save as Draft (Still to Send)'.",
    },
    {
      title: "2. Active Stylists Roster",
      badge: "Team Management",
      icon: "people-outline",
      gesture: "toggle",
      actionLabel: "🟢 Set Barber Status: Active",
      description:
        "Manage registered barbers working under your salon. Toggle their real-time duty status between Active, On Break, or Off Duty.",
      tip: "Barbers set to 'Off Duty' will not appear as available for walk-ins or bookings.",
    },
    {
      title: "3. Pending Invitations Tab",
      badge: "Tracking",
      icon: "time-outline",
      gesture: "tap",
      actionLabel: "⏳ Check Pending Invites",
      description:
        "Track invitations awaiting acceptance by stylists. You can revoke any pending invitation with a single tap if plans change.",
      tip: "Stylists receive instant alerts on their phone when an invite is waiting for them.",
    },
    {
      title: "4. Drafts (Still to Send)",
      badge: "Staging",
      icon: "document-text-outline",
      gesture: "tap",
      actionLabel: "📤 Dispatch Queued Drafts",
      description:
        "All queued drafts are safely stored in the database. When ready to officially bring them on board, tap 'Send Official Invite'.",
      tip: "Drafts allow you to assemble a team roster before officially launching your salon.",
    },
  ],
};

export const BARBER_EARNINGS_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Earnings & Payouts Guide 💰",
  subtitle: "Track every franc you earn and withdraw cash instantly!",
  steps: [
    {
      title: "1. See How Much You Made",
      badge: "Real-Time Cash",
      icon: "stats-chart-outline",
      gesture: "tap",
      actionLabel: "📈 Filter: Today / This Week",
      description:
        "Tap the buttons for Today, This Week, or This Month to see all the money you earned from giving great haircuts!",
      tip: "Every time you finish cutting someone's hair, your total goes up automatically.",
    },
    {
      title: "2. Your Ready-to-Withdraw Balance",
      badge: "Ready Money",
      icon: "wallet-outline",
      gesture: "tap",
      actionLabel: "💳 Available: 85,000 FCFA",
      description:
        "This green number is real money waiting for you. It is 100% yours and ready to be sent to your phone wallet anytime.",
      tip: "You don't have to wait for the end of the month to take out your money.",
    },
    {
      title: "3. Cash Out to MTN or Orange Money",
      badge: "Fast Payout",
      icon: "cash-outline",
      gesture: "tap",
      actionLabel: "📲 Withdraw to MTN / Orange",
      description:
        "Tap the big 'Request Withdrawal' button, choose MTN MoMo or Orange Money, and the money gets sent straight to your phone!",
      tip: "Make sure your Mobile Money phone number matches your name.",
    },
  ],
};

export const BOOKINGS_SCHEDULE_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Appointments & Schedule Guide 📅",
  subtitle: "Never miss a customer and manage your chairs like a boss!",
  steps: [
    {
      title: "1. Pick Any Day on the Calendar",
      badge: "Day Switcher",
      icon: "calendar-outline",
      gesture: "tap",
      actionLabel: "📆 Select Day: Today • 6 Cuts",
      description:
        "Tap on any day at the top to see who is coming for a haircut today, tomorrow, or later this week.",
      tip: "A bright dot under a date means you have customers booked on that day.",
    },
    {
      title: "2. Check New Booking Requests",
      badge: "Incoming Clients",
      icon: "notifications-outline",
      gesture: "tap",
      actionLabel: "✅ Accept Client Booking",
      description:
        "When a client books, you see their name, haircut, and time. Tap the green checkmark to accept or red cross to decline.",
      tip: "If you turn Auto-Confirm ON, bookings are confirmed automatically so you don't even have to tap!",
    },
    {
      title: "3. Start the Haircut with the Client Code",
      badge: "Arrival Code",
      icon: "cut-outline",
      gesture: "pin",
      actionLabel: "🔐 Enter Client PIN: 4 8 2 9",
      description:
        "When the customer sits down in your chair, ask them for their 4-digit secret code and type it in. This lets Trimly know the haircut started!",
      tip: "Using the code protects you and proves the customer arrived on time.",
    },
    {
      title: "4. Finish Cut & Get Paid",
      badge: "Complete & Earn",
      icon: "checkmark-circle-outline",
      gesture: "tap",
      actionLabel: "🎉 Finish Cut & Credit Wallet",
      description:
        "Once you finish brushing them off and styling, tap 'Finish Appointment'. Your money is added to your wallet right away!",
      tip: "Always smile and thank the customer so they leave you a 5-star review.",
    },
  ],
};

export const AVAILABILITY_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Work Hours & Days Off Guide ⏰",
  subtitle: "Tell clients exactly when your shop is open so you never get booked when resting!",
  steps: [
    {
      title: "1. Set When You Open & Close",
      badge: "Shop Hours",
      icon: "time-outline",
      gesture: "tap",
      actionLabel: "🕘 Open: 08:30 AM - 08:00 PM",
      description:
        "Choose what time your doors open in the morning and when you close at night for each day of the week.",
      tip: "Customers can only pick appointment times that fall within your open hours.",
    },
    {
      title: "2. Turn Days Off ON or OFF",
      badge: "Rest Days",
      icon: "sunny-outline",
      gesture: "toggle",
      actionLabel: "🌴 Toggle Sunday Off-Day",
      description:
        "Taking Sunday or Monday off? Simply switch the day toggle OFF. The app will block clients from booking on your rest days.",
      tip: "Resting is important! Turn off days whenever you need a break.",
    },
    {
      title: "3. Lunch & Break Times",
      badge: "Quick Breaks",
      icon: "cafe-outline",
      gesture: "tap",
      actionLabel: "☕ Add Break: 1:00 PM - 2:00 PM",
      description:
        "Need an hour for lunch or prayers? Add break intervals so no one books during your meal or rest times.",
      tip: "Your calendar automatically reserves your break slots so you can eat in peace.",
    },
    {
      title: "4. Emergency 'Shop Closed' Switch",
      badge: "Instant Pause",
      icon: "power-outline",
      gesture: "toggle",
      actionLabel: "🛑 Pause Shop Bookings Today",
      description:
        "If you have an emergency or rain blocks your salon, switch your shop status to 'Closed Today' with one tap.",
      tip: "This prevents any new bookings while you handle your personal tasks.",
    },
  ],
};

export const PORTFOLIO_TUTORIAL: {
  title: string;
  subtitle: string;
  steps: TutorialStep[];
} = {
  title: "Haircut Showcase & Photos 📸",
  subtitle: "Show off your freshest cuts so new clients run to your shop!",
  steps: [
    {
      title: "1. Snap Fresh Photos of Every Cut",
      badge: "Camera & Gallery",
      icon: "camera-outline",
      gesture: "swipe",
      actionLabel: "📷 Snap or Pick Fresh Cut",
      description:
        "After finishing a fire haircut, fade, or braids, ask your customer if you can take a quick picture from the side or back.",
      tip: "Good lighting near a window or ring light makes your cuts look 10 times crisper!",
    },
    {
      title: "2. Pick Which Service It Matches",
      badge: "Tag Your Style",
      icon: "pricetag-outline",
      gesture: "tap",
      actionLabel: "🏷️ Tag: Mid Drop Fade",
      description:
        "Tag the photo with the right cut: Fade, Waves, Knotless Braids, or Beard Trim so clients know what to order.",
      tip: "Clients love tapping on a photo and hitting 'Book This Exact Look'.",
    },
    {
      title: "3. Watch Your Bookings Multiply!",
      badge: "More Customers",
      icon: "sparkles-outline",
      gesture: "tap",
      actionLabel: "🚀 Publish to Public Lookbook",
      description:
        "Barbers with 5 or more sharp photos in their portfolio get 3 times more bookings on the Trimly map!",
      tip: "Update your portfolio weekly with your newest work to stay trending.",
    },
  ],
};
