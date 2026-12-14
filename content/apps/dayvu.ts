import type { App } from "@/lib/content/types";

// Sourced from the product's store listing (store/metadata/en-US), its
// requirements and its code at /Users/faizan/Desktop/fyizan/dayvu — not
// invented copy. Update this file, not this site's page templates, when the
// app's scope changes. Where the requirements and the code disagreed (late
// entries stop when the day ends), the code wins.
//
// The app has no in-app Privacy Policy or Terms: it links out to them
// (DAYVU_PRIVACY_URL, DAYVU_TERMS_URL), so the text below is the only copy.
// It was written from what the code collects. Keep it in step with that code
// and with the store privacy declarations.

const LEGAL_UPDATED = "2026-12-14";
const CONTACT_EMAIL = "support@fyizan.com";

export const dayvu: App = {
  slug: "dayvu",
  categorySlug: "productivity",
  name: "DayVu: Hourly Journal & To-Do",
  shortName: "DayVu",
  subtitle: "Hourly Journal & To-Do",
  tagline: "Your whole day in one app: your hours, to-dos, habits and saved links.",
  status: "in-development",
  platforms: ["ios", "android"],
  icon: {
    src: "/images/apps/dayvu/icon.png",
    alt: "DayVu app icon — a rising sun inside a ring of hour dots on deep indigo",
  },
  summary:
    "DayVu is a private app for one person: keep your day hour by hour with notes, photos or voice, beside your to-dos, habits and saved links.",
  highlights: ["Hourly journal", "To-dos and habits", "Link saver"],
  spotlight: { title: "13 of 24.", text: "Hours kept today." },
  pricingModel: "Free first day, then a one-time purchase",
  dataNote: "Without an account your journal and lists stay on your phone. Usage counts are collected.",
  headlines: {
    steps: "From this hour to everything around it in four steps.",
    pricing: "Try everything for a day. Pay once to keep going.",
  },
  loop: [
    {
      title: "Keep the hour",
      description:
        "Write a note, take a photo, film up to 10 seconds or record up to 60 seconds of voice. A quiet hour takes one tap, and still counts.",
    },
    {
      title: "Get it out of your head",
      description:
        "Add a to-do in one line. Set a reminder for anything you can't miss, then tap or swipe to tick it off.",
    },
    {
      title: "Tick your habits",
      description:
        "Give each habit its own icon and colour, tick today, and see your week, month and year.",
    },
    {
      title: "Save it for later",
      description:
        "Paste a link from any app and its picture and title come along, or keep a note. Have it brought back when you want it.",
    },
  ],
  features: [
    {
      icon: "timer",
      title: "Your day, hour by hour",
      description:
        "See the day as a timeline or on one ring. Missed an hour? Add it late, any time before the day ends.",
    },
    {
      icon: "sparkles",
      title: "Close the day",
      description: "From 6 pm, pick a mood and write a few lines about how the day went.",
    },
    {
      icon: "chart",
      title: "Look back",
      description:
        "A calendar of every day and search by words, #tags, mood or kind. DayVu Lifetime adds On this day and insights into your streaks, busiest hours and moods.",
    },
    {
      icon: "device",
      title: "No account needed",
      description:
        "Start without signing up, and use it offline. Make a free account when you want a backup or a new phone.",
    },
    {
      icon: "lock",
      title: "App lock",
      description: "Lock DayVu with Face ID, Touch ID, a fingerprint or your passcode.",
    },
    {
      icon: "share",
      title: "Export your journal",
      description:
        "One zip file with your written days and your photos, videos and voice notes, in open formats.",
    },
  ],
  privacyHighlights: [
    "No account needed. Without one, your journal and lists are kept on your phone and aren't uploaded to DayVu.",
    "With an account, DayVu's security rules let only your account read or write your journal. It is encrypted in transit and at rest, but not end to end.",
    "No ads, no feed and no followers. Nothing you keep is shown to other people.",
    "Usage counts record which screens are reached and what is tapped, never what you write or record.",
    "App lock with Face ID, Touch ID, a fingerprint or your passcode.",
    "Delete your account and everything in it from Settings.",
  ],
  pricing: [
    {
      tier: "Free",
      amount: "0",
      features: [
        "Everything open for your first 24 hours",
        "To-dos and saved links, with reminders",
        "Daily mood and reflection",
        "Reading, searching and exporting what you've kept",
        "App lock",
      ],
    },
    {
      tier: "DayVu Lifetime",
      badge: "Paid once",
      features: [
        "Keep adding moments to your hours",
        "Make new habits",
        "On this day",
        "Insights",
        "$19.99 in the US, one time. No subscription, nothing renews",
      ],
    },
  ],
  faq: [
    {
      question: "Is DayVu free?",
      answer:
        "Everything is open for your first 24 hours. After that, adding new moments, creating habits, On this day and Insights need DayVu Lifetime, a one-time purchase ($19.99 in the US). To-dos, saved links, daily reflections, mood, reminders and app lock stay free, and what you already kept stays readable and exportable.",
    },
    {
      question: "Do I need an account?",
      answer:
        "No. Without one, your journal and lists are kept on your phone. A free email-and-password account backs them up and brings them to a new phone.",
    },
    {
      question: "What if I miss an hour?",
      answer:
        "Add it late, any time before the day ends. Once a day has ended it can be read, but nothing new can be added to it.",
    },
    {
      question: "Who can see my journal?",
      answer:
        "Nothing is shared with other people. With an account, security rules let only your account read it. It is not end-to-end encrypted, so the people who run DayVu could technically access what is stored in an account.",
    },
    {
      question: "Are there ads or a subscription?",
      answer: "No. There are no ads, and the only purchase is DayVu Lifetime, paid once.",
    },
    {
      question: "Which platforms is DayVu on?",
      answer:
        "iOS and Android. DayVu is currently in development. Join the waitlist to be told when it's available.",
    },
  ],
  screenshots: [
    {
      src: "/images/apps/dayvu/screenshot-hours.jpg",
      alt: "DayVu's hour-by-hour timeline with a photo, a quiet hour, a written note and a voice note",
      kind: "poster",
    },
    {
      src: "/images/apps/dayvu/screenshot-todos.jpg",
      alt: "DayVu's to-do list showing what is left today and later, with a reminder time",
      kind: "poster",
    },
    {
      src: "/images/apps/dayvu/screenshot-habits.jpg",
      alt: "DayVu's habit tracker showing a week of ticks and streaks",
      kind: "poster",
    },
    {
      src: "/images/apps/dayvu/screenshot-saved.jpg",
      alt: "DayVu's Saved tab with links shown as picture cards and reminder times",
      kind: "poster",
    },
    {
      src: "/images/apps/dayvu/screenshot-keep-an-hour.jpg",
      alt: "DayVu's current hour with buttons for a note, photo, voice note or video",
      kind: "poster",
    },
    {
      src: "/images/apps/dayvu/screenshot-habit-year.jpg",
      alt: "DayVu's year view of habits, one square for every day",
      kind: "poster",
    },
    {
      src: "/images/apps/dayvu/screenshot-private.jpg",
      alt: "DayVu's lock screen asking for Face ID, a fingerprint or a passcode",
      kind: "poster",
    },
  ],
  waitlistEnabled: true,
  contactEmail: CONTACT_EMAIL,
  accentColor: "productivity",
  updatedAt: LEGAL_UPDATED,

  support: {
    intro: [
      "Answers to common DayVu questions are below. If yours isn't covered, email us.",
    ],
    contactEmail: CONTACT_EMAIL,
    includeInEmail:
      "If something isn't working, include your phone model and system version, and what you tapped before it went wrong.",
    topics: [
      {
        question: "How do I keep an hour?",
        answer:
          "Open Today. On the current hour, choose a note, photo, voice note or video, or mark it as nothing special. An hour can hold more than one moment.",
      },
      {
        question: "Why can't I add to yesterday?",
        answer:
          "A day is kept as it goes by. You can fill a missed hour until the day ends. After that the day can be read, but nothing new can be added to it.",
      },
      {
        question: "What does DayVu Lifetime include?",
        answer:
          "Adding moments to your hours, making new habits, On this day and Insights, after the first 24 hours. It is paid once and nothing renews. To-dos, saved links, mood, reflections, reminders and app lock are free.",
      },
      {
        question: "I bought Lifetime but it's locked. What do I do?",
        answer:
          "Tap Restore purchase on the price screen or in Settings, signed in to the same Apple or Google store account you bought with. If it still doesn't unlock, email us.",
      },
      {
        question: "How do refunds work?",
        answer:
          "Purchases are billed by Apple or Google, and refunds follow their policies. Ask them for a refund; we can't issue one directly.",
      },
      {
        question: "How do I move to a new phone?",
        answer:
          "Create an account (Settings → Create account or log in) on your old phone, wait until everything has reached it, then log in on the new phone. Without an account, your journal stays only on the phone it was made on.",
      },
      {
        question: "What happens if I delete the app?",
        answer:
          "With an account, log in again and your journal comes back. Without one, the copy on your phone is deleted with the app, so make an account or export first.",
      },
      {
        question: "My reminders aren't arriving. What should I check?",
        answer:
          "Make sure notifications for DayVu are allowed in your phone's Settings and that Focus or Do Not Disturb isn't silencing them. Hourly nudges only come between 8 am and 10 pm, and only for an hour with nothing in it yet.",
      },
      {
        question: "Can I stop DayVu adding my location?",
        answer:
          "Yes. Turn off Add location to moments in Settings, or remove the place from any single moment. DayVu only asks for location while you are adding to your journal or turning this on.",
      },
      {
        question: "What are link previews?",
        answer:
          "Saved links show their page's picture and title. To get them, your phone asks the linked site, so that site can tell you saved its link. You can turn previews off in Settings.",
      },
      {
        question: "How do I export my journal?",
        answer:
          "Open Settings → Export your journal. You get a zip file with your days and your photos, videos and voice notes. It doesn't include places, to-dos, habits or saved links yet; email us if you need a copy of those from your account.",
      },
      {
        question: "Can I try it with sample data?",
        answer:
          "Yes. A banner on Today, or See a demo journal in Settings, opens a demo full of made-up days. Nothing you do there touches your own journal.",
      },
      {
        question: "How do I delete my account?",
        answer:
          "In the app, open Settings → Delete account and enter your password. This permanently deletes your journal, lists and account. It cannot be undone, so export first if you want a copy.",
      },
    ],
  },

  privacyPolicy: {
    updatedAt: LEGAL_UPDATED,
    intro: [
      "DayVu: Hourly Journal & To-Do (\"DayVu\"), built by Faizan Gillani, is a private journal and planner for one person. There is no feed, no sharing between users and no advertising. We do not sell your personal information.",
      "This policy explains what DayVu collects, where it goes and what you can do about it. You can use DayVu with or without an account, and what leaves your phone differs between the two.",
    ],
    sections: [
      {
        heading: "Using DayVu without an account",
        body: [
          "Your journal (notes, photos, videos, voice notes, moods, reflections, tags and places), to-dos, habits and saved links are kept on your phone. They are not uploaded to DayVu.",
          "Some information still leaves your phone: the usage counts, location lookups, link previews and purchase information described below.",
        ],
      },
      {
        heading: "If you make an account",
        body: [
          "Account details: your email address and password, handled by Firebase Authentication. We never see your password in plain text.",
          "Your content: everything you keep in DayVu, including what was on your phone before you signed up, is copied to your account in Google Firebase so it can be backed up and brought to another phone.",
          "Account record: your email address and account ID, when the account was made and last used, whether you own DayVu Lifetime, when your free day began, your phone's system, the app version and your language. If you used DayVu on the same phone before signing up, this record is also linked to that phone's usage counts.",
        ],
      },
      {
        heading: "Location",
        body: [
          "Location is optional. If you allow it, DayVu reads where you are when you add to your journal and keeps the coordinates and a place name with that moment. It does not follow you in the background.",
          "To turn coordinates into a place name, your phone's own location service (from Apple or Google) is asked. You can turn places off in Settings, remove one from any moment, or withdraw the permission in your phone's settings.",
        ],
      },
      {
        heading: "Links you save",
        body: [
          "To show a saved link's picture and title, your phone asks the linked website for them (for YouTube, also YouTube's image server). That site receives the request and your IP address, as when you visit a page. No separate preview service sees your links. Turn Link previews off in Settings to stop this.",
        ],
      },
      {
        heading: "Camera, microphone, photos, notifications and app lock",
        body: [
          "DayVu uses the camera, microphone and photo library only when you choose to add a photo, video or voice note. Location details inside a photo file are removed from the copy DayVu makes.",
          "Reminders are scheduled on your phone.",
          "If you turn on app lock, your phone's system checks your face, fingerprint or passcode. DayVu never receives or stores biometric data.",
        ],
      },
      {
        heading: "Usage counts",
        body: [
          "DayVu counts how the app is used: opening it, the introduction pages seen, seeing the price, buying or declining, being asked to make an account, signing up or logging in, opening the demo, and that a moment was added and of what kind (note, photo, video, voice or quiet). These counts never contain anything you write or record.",
          "Google Analytics for Firebase receives these events with details such as your device model, system version and approximate region, under an ID for your app install, and under your account ID once you sign in. DayVu does not collect your advertising identifier.",
          "While you have no account, DayVu also keeps a record of these counts in its own database under a random ID that does not name you, with the days the app was used, the app and system versions, your language, whether you own Lifetime and when your free day began. If you later make an account on that phone, the two are linked.",
        ],
      },
      {
        heading: "Purchases",
        body: [
          "Apple or Google takes payment for DayVu Lifetime; we never see your card details. RevenueCat, which manages the purchase, receives purchase information, a random ID or your account ID, and your app install's analytics ID.",
        ],
      },
      {
        heading: "Service providers and sharing",
        body: [
          "Google Firebase (Authentication, Cloud Firestore, Cloud Storage and Analytics) holds accounts, content and usage counts. RevenueCat manages purchases. Apple and Google handle payments, app distribution and location names.",
          "We use this information to run the app, keep your journal available to you, handle your purchase, understand which parts of the app are used and answer support requests. We may disclose information if the law requires it. We do not use your content for advertising or to train AI models.",
        ],
      },
      {
        heading: "Security",
        body: [
          "Data sent to Firebase is encrypted in transit, and encrypted at rest by Google. Security rules let only your account read or write your journal and lists.",
          "DayVu is not end-to-end encrypted. The people who run DayVu could technically access what is stored in an account. The copy on your phone is in the app's private storage, protected by your phone's own encryption. No system is completely secure.",
        ],
      },
      {
        heading: "Keeping and deleting data",
        body: [
          "Account content is kept until you delete it or your account. Settings → Delete account removes your journal, photos, videos, voice notes, to-dos, habits, saved links, tags, account record and sign-in.",
          "The usage counts made before you had an account are not deleted with it, but once your account record is gone nothing links them to you. Google Analytics and purchase records are kept by Google, Apple and RevenueCat under their own retention rules.",
          "Without an account, deleting the app removes your journal from the phone. If your phone backs up app data to iCloud or Google, a copy may be in that backup. Files you exported are yours to delete.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "Depending on where you live, you may have the right to access, correct, delete or receive a copy of your personal information, to object to or restrict its use, and to complain to your data protection authority. Email " +
            CONTACT_EMAIL +
            " to ask. We respond within the time required by applicable law (generally within 30 days).",
        ],
      },
      {
        heading: "Children's privacy",
        body: [
          "DayVu is not directed at children under 13, or under the minimum age of digital consent in your country if higher. We do not knowingly collect their information; contact us if you believe this has happened.",
        ],
      },
      {
        heading: "International transfers",
        body: [
          "Our service providers may process and store data in the United States or other countries where they operate, using the safeguards they provide.",
        ],
      },
      {
        heading: "Changes and contact",
        body: [
          "We may update this policy as the app changes. The date above shows the latest version. Questions: " +
            CONTACT_EMAIL +
            ".",
        ],
      },
    ],
  },

  termsOfService: {
    updatedAt: LEGAL_UPDATED,
    intro: [
      "These Terms apply to DayVu: Hourly Journal & To-Do (\"DayVu\"), built by Faizan Gillani. By using the app you agree to them and to the Privacy Policy. If you do not agree, do not use the app.",
    ],
    sections: [
      {
        heading: "Eligibility and accounts",
        body: [
          "You must be at least 13, or the minimum age of digital consent in your country if higher. An account is optional. If you make one, keep your password confidential, give accurate details and tell us if you suspect someone else is using it.",
        ],
      },
      {
        heading: "The service",
        body: [
          "DayVu lets you keep a journal by the hour, to-dos, habits and saved links, and set reminders. A day that has ended can be read but not added to. Reminders depend on your phone and its settings, so don't rely on them for anything where a missed alert could cause harm. We may add, change or remove features.",
        ],
      },
      {
        heading: "Free day and DayVu Lifetime",
        body: [
          "Everything is open for the first 24 hours of use. After that, adding moments, making habits, On this day and Insights need DayVu Lifetime. What you already kept stays readable, and to-dos, saved links, mood, reflections, reminders and app lock remain free.",
          "DayVu Lifetime is a one-time in-app purchase, not a subscription. It costs $19.99 in the US; the App Store or Google Play shows the price for your region. \"Lifetime\" means for as long as DayVu is offered. Payment and refunds are handled by Apple or Google under their policies.",
        ],
      },
      {
        heading: "Your content",
        body: [
          "What you keep in DayVu is yours. You give us only the permission needed to store, process and show it back to you, until you delete it or your account.",
        ],
      },
      {
        heading: "Acceptable use",
        body: [
          "Use DayVu lawfully and for personal purposes. Do not store unlawful content, record people where the law requires their consent and you don't have it, try to reach another person's account or data, get around the app's security or purchase checks, or disrupt the service. We may suspend accounts that break these rules.",
        ],
      },
      {
        heading: "Ownership and third parties",
        body: [
          "The DayVu name, design and software belong to us. The app relies on services from third parties, and links you save lead to sites we don't control.",
        ],
      },
      {
        heading: "Ending use",
        body: [
          "You may stop using DayVu or delete your account at any time. We may suspend or end access if you break these Terms, if the law requires it or if we stop offering the service, with notice where practical.",
        ],
      },
      {
        heading: "Disclaimer and liability",
        body: [
          "DayVu is provided \"as is\" and \"as available\", without warranties. We don't promise it will be uninterrupted or error-free, or that content can never be lost. Export anything you can't afford to lose.",
          "To the extent the law allows, DayVu and Faizan Gillani are not liable for indirect, incidental or consequential damages, or lost data or profits. Our total liability will not exceed what you paid for DayVu or US$20, whichever is greater. Some places don't allow these limits, and nothing here overrides your mandatory consumer rights.",
        ],
      },
      {
        heading: "App store terms",
        body: [
          "If you got DayVu from the Apple App Store, this agreement is between you and us, not Apple, and Apple is not responsible for the app, its support or claims about it. Your licence is for Apple devices you own or control, under the App Store's Usage Rules. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you.",
          "If you got DayVu from Google Play, the Google Play Terms of Service also apply to your download and purchase.",
        ],
      },
      {
        heading: "Disputes, changes and contact",
        body: [
          "Please contact us first so we can try to resolve a problem informally. Unresolved disputes go to the courts or forum that apply where you live. If part of these Terms can't be enforced, the rest still applies.",
          "We may update these Terms, and the date above shows the latest version. Questions: " +
            CONTACT_EMAIL +
            ".",
        ],
      },
    ],
  },

  accountDeletion: {
    updatedAt: LEGAL_UPDATED,
    intro: [
      "DayVu: Hourly Journal & To-Do (\"DayVu\"), built by Faizan Gillani, lets you delete your account and its data at any time. This page explains how, whether or not you have the app installed.",
    ],
    sections: [
      {
        heading: "How to delete your account in the app",
        body: [
          "1. Open DayVu and go to Settings.",
          "2. Tap Delete account.",
          "3. Enter your password and confirm.",
          "This permanently deletes your account straight away. It cannot be undone, so export your journal first if you want a copy.",
        ],
      },
      {
        heading: "Delete your account without opening the app",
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
          "Your journal: every day, note, photo, video, voice note, mood, reflection, tag and place.",
          "Your lists: to-dos, habits and saved links.",
          "Your account record and your sign-in.",
        ],
      },
      {
        heading: "What isn't deleted, and why",
        body: [
          "Usage counts made before you had an account stay under a random ID. They hold nothing from your journal, and once your account record is gone nothing links them to you.",
          "Google Analytics events and purchase records are kept by Google, Apple and RevenueCat under their own retention rules. Purchase records let you restore DayVu Lifetime.",
          "Copies you exported, and any phone backup made by iCloud or Google, are in your hands.",
        ],
      },
      {
        heading: "Contact",
        body: ["Questions about account or data deletion: " + CONTACT_EMAIL + "."],
      },
    ],
  },
};
