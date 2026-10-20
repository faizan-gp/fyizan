import type { App } from "@/lib/content/types";

// Sourced from the product's own README, requirements, store listings
// (store_assets/apple/listing.md, store_assets/google/listing.md) and in-app
// Privacy and Terms (lib/screens/settings/legal_screen.dart) at
// /Users/faizan/Desktop/fyizan/withyn — not invented copy. Update this file,
// not this site's page templates, when the app's scope changes.
//
// The privacy policy and terms below are the in-app text, so the hosted copy
// the stores link to matches what the app shows. Keep them in sync with
// legal_screen.dart and with the store privacy declarations.
//
// The project folder and Firebase project are called "withyn"; the app, its
// bundle id (com.fyizan.checkyn) and its store name are Checkyn.

const LEGAL_UPDATED = "2026-10-21";
const CONTACT_EMAIL = "hyrax9562@outlook.com";

export const checkyn: App = {
  slug: "checkyn",
  categorySlug: "couples",
  name: "Checkyn: Couple Location Share",
  shortName: "Checkyn",
  subtitle: "Couple Location Share",
  tagline: "See each other on a private map. Just for two, and never more than 24 hours.",
  status: "in-development",
  platforms: ["ios", "android"],
  icon: {
    src: "/images/apps/checkyn/icon.png",
    alt: "Checkyn app icon — a folded paper map with an orange pin and a violet pin joined by a dashed line",
  },
  summary:
    "Checkyn is a private map for two. Pair with your partner, choose to share where you are, and see how far apart you are and your last 24 hours.",
  highlights: ["24-hour trails", "Distance apart", "Hide anytime"],
  spotlight: { title: "2.9 mi apart", text: "as the crow flies" },
  pricingModel: "Free to share, Pro to see your partner (3-day free trial)",
  dataNote: "Your location goes only to the partner you pair with, and is deleted after 24 hours.",
  headlines: {
    steps: "From two phones to one shared map in four steps.",
    pricing: "Sharing is free. Seeing each other takes Pro.",
  },
  loop: [
    {
      title: "Pair with one code",
      description:
        "Create an account and share your invite code. Your partner enters it, and you're connected.",
    },
    {
      title: "Choose to share",
      description:
        "Nothing is shared until you say so, and it's tied to the one partner you paired with.",
    },
    {
      title: "See each other",
      description:
        "Both of you on one map, with the distance and direction between you and each other's last 24 hours.",
    },
    {
      title: "Stay in control",
      description:
        "Hide your tracks for an hour or a day, stop sharing, or unpair whenever you like. Your trail is deleted when you stop.",
    },
  ],
  features: [
    {
      icon: "gauge",
      title: "Distance and direction",
      description:
        "Both of you on a map drawn in the app, with how far apart you are and which way. Open any spot in your maps app with a tap.",
    },
    {
      icon: "timer",
      title: "24-hour trails",
      description:
        "Each of your partner's last 24 hours as a trail of check-ins, plus how long they've been somewhere and how far they've moved today. Anything older is deleted.",
    },
    {
      icon: "lock",
      title: "Hide your tracks",
      description:
        "Go off the map for an hour, three, eight or a whole day. Nothing is recorded while you're hidden.",
    },
    {
      icon: "sliders",
      title: "Background updates, by choice",
      description:
        "Your location updates while Checkyn is open. Updating in the background is a separate choice: off by default, and your partner can see whether it's on.",
    },
    {
      icon: "shield",
      title: "Seen both ways",
      description:
        "You each see whether the other is sharing, and when the other last looked.",
    },
    {
      icon: "sparkles",
      title: "Make it yours",
      description:
        "Eight color palettes, your own custom colors and backgrounds, in light or dark.",
    },
  ],
  privacyHighlights: [
    "Only the one person you pair with can ever see your location. Checkyn isn't a family locator or a friend finder.",
    "Sharing is off until you turn it on, and it's tied to the partner you chose.",
    "Never more than 24 hours. Older check-ins are deleted by your phone, and by the server every hour.",
    "Checkyn draws its own map, so no map provider, advertiser or analytics service ever sees your location.",
    "No ads.",
    "Delete your account and all of your data from Settings.",
  ],
  pricing: [
    {
      tier: "Free",
      amount: "0",
      features: [
        "Share your own location with your partner",
        "Every control over it: stop sharing, hide your tracks, background updates and who looked",
        "Eight color palettes and your own custom colors",
        "A free 3-day Pro trial for you both: no card, nothing renews",
      ],
    },
    {
      tier: "Checkyn Pro",
      badge: "Monthly or yearly",
      features: [
        "See where your partner is, and whether they share",
        "Distance and direction between you",
        "Their last 24 hours as a trail",
        "One subscription covers you both",
        "Cancel in your store account or in Settings",
      ],
    },
  ],
  faq: [
    {
      question: "Who can see my location?",
      answer:
        "Only the one partner you paired with, and only while you are paired. Nobody else, including other Checkyn users, can read your profile or your location. If you unpair, sharing stops and your location history is deleted.",
    },
    {
      question: "Does Checkyn track me in the background?",
      answer:
        "Not unless you turn it on. Your location updates while Checkyn is open. Background updates are a separate, optional choice with their own explanation and the phone's \"Always\" location permission. Your partner can see whether it's on, and you can turn it off at any time.",
    },
    {
      question: "How long is my location kept?",
      answer:
        "Never more than 24 hours. Older check-ins are deleted by your phone whenever it updates, and by the server every hour. Stopping sharing deletes your shared location at once.",
    },
    {
      question: "Can I hide where I am?",
      answer:
        "Yes. Hide your tracks for an hour, three, eight or a whole day, and nothing is recorded while you're hidden. Or stop sharing altogether.",
    },
    {
      question: "Is Checkyn free?",
      answer:
        "Sharing your own location, and every control over it, is always free. Seeing your partner is part of Checkyn Pro, and one subscription covers you both. After you pair, you can start a free 3-day trial together: no payment details, nothing renews, and it only starts when you tap it.",
    },
    {
      question: "Does Checkyn use a map service?",
      answer:
        "No. Checkyn draws its own map, so no map provider, advertiser or analytics service receives your location. The only exception is when you tap Open in Maps on a spot yourself, which hands that one spot to your phone's maps app.",
    },
    {
      question: "Can I use it to follow someone?",
      answer:
        "No. Checkyn is for two people who both want to share. Both of you can see whether the other is sharing, whether it updates in the background, and when the other last looked. Never use it to follow someone without their knowledge.",
    },
    {
      question: "Which platforms is Checkyn on?",
      answer:
        "iOS and Android phones. Checkyn is currently in development. Join the waitlist to be told when it's available.",
    },
  ],
  screenshots: [
    {
      src: "/images/apps/checkyn/screenshot-map.jpg",
      alt: "Checkyn map showing two people's pins and trails, 2.9 mi apart, with a Both, Leo and You switch",
      kind: "poster",
    },
    {
      src: "/images/apps/checkyn/screenshot-apart.jpg",
      alt: "Checkyn showing a partner's card with when they were last seen, how far they've moved in 24 hours and how many places, beside your own card",
      kind: "poster",
    },
    {
      src: "/images/apps/checkyn/screenshot-day.jpg",
      alt: "Checkyn's last 24 hours as a list of check-ins from both people, each with a time and a distance from the spot before",
      kind: "poster",
    },
    {
      src: "/images/apps/checkyn/screenshot-background.jpg",
      alt: "Checkyn's Your location controls with sharing on, an Update in the background switch turned on, and buttons to hide tracks, update now and stop sharing",
      kind: "poster",
    },
    {
      src: "/images/apps/checkyn/screenshot-hide.jpg",
      alt: "Checkyn's Hide my tracks sheet offering 1 hour, 3 hours, 8 hours or 24 hours",
      kind: "poster",
    },
    {
      src: "/images/apps/checkyn/screenshot-private.jpg",
      alt: "Checkyn's Share where you are with Leo consent sheet, listing four points about what is shared, with Share my location and Not now buttons",
      kind: "poster",
    },
    {
      src: "/images/apps/checkyn/screenshot-pair.jpg",
      alt: "Checkyn's Connect with your partner screen showing your invite code, with Copy code and Share buttons and a field for your partner's code",
      kind: "poster",
    },
    {
      src: "/images/apps/checkyn/screenshot-style.jpg",
      alt: "Checkyn's Theme Color screen on a dark background, with eight palettes, a custom option and background choices",
      kind: "poster",
    },
  ],
  waitlistEnabled: true,
  contactEmail: CONTACT_EMAIL,
  accentColor: "couples",
  updatedAt: LEGAL_UPDATED,

  support: {
    intro: [
      "Need a hand with Checkyn? Check the common questions below, or email and you'll get a reply from the developer.",
    ],
    contactEmail: CONTACT_EMAIL,
    includeInEmail: "Please include your device model and OS version.",
    topics: [
      {
        question: "How do I pair with my partner?",
        answer:
          "Create an account in Checkyn and open the Pair screen. Copy your invite code or tap Share to send it. Your partner enters it in the partner-code field and taps Connect. Codes look like ABC-DEF and work with or without the dash.",
      },
      {
        question: "Connecting says the code wasn't found, or that someone is already connected",
        answer:
          "Check the code for typos: codes never contain 0, O, 1, I, 5 or S. You can't connect with yourself, and each person can be paired with only one partner at a time, so someone who is already paired has to unpair first.",
      },
      {
        question: "I can't see my partner on the map",
        answer:
          "Seeing your partner is part of Checkyn Pro, and one subscription covers you both. If neither of you has Pro and no free trial is running, the map shows a locked card. Either of you can start the free 3-day trial or subscribe from there. Your partner also needs to have chosen to share their location.",
      },
      {
        question: "My partner's location is out of date",
        answer:
          "Locations come from your phones and can be delayed or missing when a phone is offline, has location turned off, or limits background activity to save battery. Your location updates while Checkyn is open. If background updates are on, Android checks in about every 15 minutes.",
      },
      {
        question: "Why does Checkyn ask for \"Always\" location?",
        answer:
          "Only if you turn on Update in the background. It lets Checkyn take a check-in while the app is closed, so your partner sees you move. It's off by default, your partner can see whether it's on, and you can turn it off at any time. On iPhone it uses significant-location-change monitoring and background refresh, not continuous GPS.",
      },
      {
        question: "How do I hide my location?",
        answer:
          "On the map, open Your location and tap Hide my tracks, then choose 1, 3, 8 or 24 hours. You can show your tracks again early. To stop completely, tap Stop sharing, which also deletes your trail.",
      },
      {
        question: "How do I stop sharing or unpair?",
        answer:
          "Stop sharing from Your location on the map, and your trail is deleted. To unpair, go to Settings. Unpairing clears the link on both phones, stops sharing and deletes your trail. If your partner unpairs, Checkyn tells you what happened.",
      },
      {
        question: "How do I cancel Checkyn Pro?",
        answer:
          "In your App Store or Google Play subscription settings, or in Settings → Checkyn Pro → Manage subscription. Cancelling keeps Pro until the end of the period you paid for. On a new phone, use Restore purchases in Settings to bring Pro back.",
      },
      {
        question: "I forgot my password",
        answer:
          "On the sign-in screen, tap Forgot password?, enter your email and tap Send reset link. The message is the same whether or not an account exists for that address.",
      },
      {
        question: "How do I delete my account?",
        answer:
          "Open Settings, tap Delete account and enter your password. This deletes your profile, your location history and your link with your partner. See the Delete Account page for details, including how to ask by email.",
      },
    ],
  },

  privacyPolicy: {
    updatedAt: LEGAL_UPDATED,
    intro: [
      "Checkyn lets two people who have paired with each other share where they are. This policy explains what we store, who can see it, and how long it is kept.",
      "Checkyn (\"the App\") is built by Faizan Gillani, an independent developer. Questions: " +
        CONTACT_EMAIL +
        ".",
    ],
    sections: [
      {
        heading: "What we store",
        body: [
          "Account: your name, your email address, your invite code, who you are paired with, and the app version you use.",
          "Checkyn Pro: whether you have it — and, for a plan you have cancelled, when it ends — and when your free trial started. Your partner’s app reads these, because one subscription covers you both.",
          "Location: while you share, your check-ins from the last 24 hours — coordinates, the time you were seen there, and the accuracy your phone reported — whether you update in the background, your phone’s time zone, and, while your tracks are hidden, until when.",
          "Who looked: when you last looked at your partner’s location, and when they last looked at yours.",
        ],
      },
      {
        heading: "Who can see it",
        body: [
          "Only you and the one partner you chose to share with — and only while you are paired. Nobody else, including other Checkyn users, can read your profile or your location. If you unpair, sharing stops and your location history is deleted.",
        ],
      },
      {
        heading: "When your location is collected",
        body: [
          "Only after you choose to share it. Your location updates while Checkyn is open. If you also turn on background updates, Checkyn collects your location in the background, even when the app is closed or not in use, so your partner can see where you are — when you move, and now and then when you stay in one place. You can turn background updates off, hide your tracks for a while, or stop sharing at any time.",
        ],
      },
      {
        heading: "How long it is kept",
        body: [
          "Check-ins older than 24 hours are deleted — by your phone whenever it updates, and by our server every hour regardless. Stopping sharing deletes your shared location at once. Deleting your account deletes your profile, your location and your who-looked record.",
        ],
      },
      {
        heading: "No third parties see your location",
        body: [
          "Checkyn draws its own map. No map provider, geocoder, advertiser or analytics service receives your location. The only exception is when you tap “Open in Maps” on a spot yourself, which hands that one spot to your phone’s maps app.",
        ],
      },
      {
        heading: "Where it is stored",
        body: [
          "Your data is stored with Google Firebase (Authentication and Cloud Firestore), protected by security rules that allow access only to you and your partner as described above.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "If you buy Checkyn Pro, the App Store or Google Play takes the payment — Checkyn never sees your card. RevenueCat, which manages Checkyn’s purchases, receives your account’s ID and your purchase history (never your location, name or email), so Pro works on every phone you sign in to. Records of purchases are kept by the store and by RevenueCat, for billing and for restoring purchases. The free trial collects no payment details at all.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "Change your name in Settings. Stop sharing, turn background updates off or hide your tracks from the map. Unpair or delete your account in Settings — deleting your account removes your data permanently.",
        ],
      },
      {
        heading: "Contact",
        body: [
          "Questions about this policy: " + CONTACT_EMAIL + ", or use the support link on Checkyn’s App Store or Google Play page.",
        ],
      },
    ],
  },

  termsOfService: {
    updatedAt: LEGAL_UPDATED,
    intro: [
      "These Terms govern your use of Checkyn (\"the App\"), built by Faizan Gillani. By using the App, you agree to them.",
    ],
    sections: [
      {
        heading: "Using Checkyn",
        body: [
          "Checkyn is for two people who both agree to see each other’s location. Only pair with someone who wants to pair with you, and only share your location if you want them to see it.",
        ],
      },
      {
        heading: "Consent and safety",
        body: [
          "Never use Checkyn to track someone without their knowledge or agreement. Sharing is always visible to both people: each of you sees whether the other is sharing, whether it updates in the background, and when the other last looked.",
        ],
      },
      {
        heading: "Accuracy",
        body: [
          "Locations come from your phones and may be approximate, delayed or missing — for example when a phone is offline, has location turned off, or limits background activity to save battery. Don’t rely on Checkyn in an emergency.",
        ],
      },
      {
        heading: "Your account",
        body: [
          "Keep your password safe. You are responsible for activity on your account. You can delete your account at any time in Settings.",
        ],
      },
      {
        heading: "Checkyn Pro",
        body: [
          "Seeing each other’s location needs Checkyn Pro, and one subscription covers you both: when either of you has it, so does the other — for as long as you are paired. Your own location, and the controls over it, are always free.",
          "Free trial: after pairing, either of you can start a free trial of Checkyn Pro for both of you, for 3 days. No payment details are taken and nothing is charged; when it ends, seeing each other needs Checkyn Pro. Each account can have one free trial.",
          "Plans: Checkyn Pro is sold through the App Store or Google Play, on their terms. The monthly and yearly plans renew automatically until you cancel — in your store account, or in Settings → Checkyn Pro → Manage subscription — and cancelling keeps Pro until the end of the period you paid for. Restore purchases in Settings brings Pro back on a new phone.",
        ],
      },
      {
        heading: "Changes",
        body: [
          "We may update Checkyn and these terms. If a change matters, we’ll say so in the app.",
        ],
      },
      {
        heading: "Contact",
        body: [
          "Questions about these terms: " + CONTACT_EMAIL + ", or use the support link on Checkyn’s App Store or Google Play page.",
        ],
      },
    ],
  },

  accountDeletion: {
    updatedAt: LEGAL_UPDATED,
    intro: [
      "Checkyn: Couple Location Share (\"Checkyn\"), built by Faizan Gillani, lets you delete your account and its data at any time. This page explains how, whether or not you have the App installed.",
    ],
    sections: [
      {
        heading: "How to delete your account (in the App)",
        body: [
          "1. Open Checkyn and go to Settings.",
          "2. Tap Delete account.",
          "3. Enter your password and tap Delete forever.",
          "This permanently deletes your account straight away. It cannot be undone. See \"What gets deleted\" below.",
        ],
      },
      {
        heading: "Delete your account without opening the App",
        body: [
          "Email " +
            CONTACT_EMAIL +
            " from the address on your account and ask for your account to be deleted.",
          "Deletion requests submitted this way are completed within 30 days.",
        ],
      },
      {
        heading: "What gets deleted",
        body: [
          "Your profile: your name, your email address, your invite code and your Checkyn Pro status.",
          "Your location: your shared check-ins and your record of who looked, deleted before your account itself.",
          "Your link with your partner. If you are paired, you are unpaired first, which also stops sharing and deletes your trail.",
          "Your sign-in: the account you use to log in to Checkyn is deleted last.",
        ],
      },
      {
        heading: "What isn't deleted, and why",
        body: [
          "A leftover record linking your old invite code to your deleted account ID can remain. It holds no name, email address or location, and the code stops working once your account is gone.",
          "Purchase records. If you bought Checkyn Pro, the App Store or Google Play and RevenueCat keep the records of that purchase, under an account ID that no longer points to a profile, for billing and for restoring purchases. Checkyn never sees your payment details.",
        ],
      },
      {
        heading: "Contact",
        body: ["Questions about account or data deletion: " + CONTACT_EMAIL + "."],
      },
    ],
  },
};
