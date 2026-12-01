import type { App } from "@/lib/content/types";

// Sourced from the live App Store listing (id6787663620) and the product's
// store_assets/apple/listing.md at /Users/faizan/Desktop/fyizan/hs/hourstory
// — not invented copy. Update this file, not this site's page templates,
// when the app's scope changes.
//
// The privacy policy and terms below are the in-app text
// (lib/screens/settings/legal_screen.dart in the app project), so the hosted
// copy matches what the app shows. Keep them in sync with that file.

const CONTACT_EMAIL = "support@fyizan.com";

export const hourstory: App = {
  slug: "hourstory",
  categorySlug: "couples",
  name: "HourStory: Couples Journal",
  shortName: "HourStory",
  subtitle: "Couples Journal",
  tagline: "Share one small moment every hour, and let your partner witness your day.",
  status: "live",
  platforms: ["ios"],
  icon: {
    src: "/images/apps/hourstory/icon.png",
    alt: "HourStory app icon",
  },
  summary:
    "HourStory is a shared journal for couples who are apart during the day. Share a photo, video, voice note or a few words each hour, and see your partner's.",
  highlights: ["Hourly moments", "Shared timeline", "Day films"],
  spotlight: { title: "24 hours.", text: "Two people, one shared day." },
  pricingModel: "Free, with optional Premium for two",
  ads: "Once paired, a short video ad unlocks each post on the free plan. None with Premium.",
  dataNote: "Private mode keeps moments to yourself. Export or delete your data any time.",
  headlines: {
    steps: "From a quiet hour to a shared day in four steps.",
    pricing: "Free to start. One Premium covers you both.",
  },
  loop: [
    {
      title: "Get a gentle nudge",
      description: "Once an hour, HourStory asks one question: what's around you right now?",
    },
    {
      title: "Share the moment",
      description: "Answer with a photo, a 5-second video, a voice note or a few words. A quiet hour can be marked “nothing special”.",
    },
    {
      title: "Witness each other",
      description: "See your hours and theirs side by side, live or as an end-of-day story, in each other's time zone.",
    },
    {
      title: "Look back",
      description: "Replay any day as a short film, and keep the moments worth keeping in Memories.",
    },
  ],
  features: [
    {
      icon: "timer",
      title: "One moment every hour",
      description: "A gentle nudge, with no pressure and nobody keeping score. Missed one? Fill it in afterward, even if you were offline.",
    },
    {
      icon: "layers",
      title: "A shared timeline",
      description: "Your hours and theirs on one timeline. Each moment keeps the hour it happened for them, so it works across time zones.",
    },
    {
      icon: "share",
      title: "Hearts, replies and chat",
      description: "Heart a moment, reply, send a voice message or tap “thinking of you”, in one private chat for the two of you.",
    },
    {
      icon: "sparkles",
      title: "Day films and recaps",
      description: "Watch any day play back as a short film, with weekly, monthly and yearly recaps.",
    },
    {
      icon: "chart",
      title: "See your rhythm",
      description: "Your peak hour, busiest weekday and streaks, plus Sync, which shows where your days overlap.",
    },
    {
      icon: "lock",
      title: "Private mode",
      description: "Keep some moments just for you, and make the app yours with your own colors and backgrounds.",
    },
  ],
  privacyHighlights: [
    "Private mode: moments only you can see, even from your partner.",
    "Export your moments or delete your account whenever you like.",
    "One private chat, just the two of you.",
  ],
  pricing: [
    {
      tier: "Free",
      amount: "0",
      features: [
        "Post photos, video, voice notes and short notes",
        "Shared timeline with your partner",
        "Posting is free and ad-free until you pair",
        "After pairing, each post is unlocked by one short video ad",
      ],
    },
    {
      tier: "Premium",
      badge: "Covers both of you",
      features: [
        "No ads for either partner",
        "Unlimited video moments and the full Memories archive",
        "Sync insights and film recaps",
        "Custom colors and backgrounds, unlimited Private mode",
        "Voice messages and data export",
        "$8.99 monthly or $49.99 yearly, with 3 days of Premium when you pair",
      ],
    },
  ],
  faq: [
    {
      question: "Which platforms is HourStory on?",
      answer: "iPhone and iPad, from the App Store.",
    },
    {
      question: "Is HourStory free?",
      answer:
        "Yes. Posting is free until you pair. After that, each post comes with a short video ad unless either of you has Premium. “Nothing special” posts never need one.",
    },
    {
      question: "Does one subscription cover both of us?",
      answer: "Yes. One Premium subscription removes the ads and unlocks every Premium feature for both partners.",
    },
    {
      question: "Does it work across time zones?",
      answer:
        "Yes. Partners in different time zones see each other's moments on the same clock, and late-night moments land on the right day.",
    },
  ],
  screenshots: [
    { src: "/images/apps/hourstory/screenshot-01-today.jpg", alt: "HourStory Today screen showing your hours and your partner's side by side", kind: "poster" },
    { src: "/images/apps/hourstory/screenshot-03-a-gentle-nudge.jpg", alt: "HourStory hourly nudge asking what is around you", kind: "poster" },
    { src: "/images/apps/hourstory/screenshot-04-capture.jpg", alt: "HourStory capture screen for photo, video, voice or a note", kind: "poster" },
    { src: "/images/apps/hourstory/screenshot-05-witness.jpg", alt: "HourStory partner view of your day as a story", kind: "poster" },
    { src: "/images/apps/hourstory/screenshot-07-film.jpg", alt: "HourStory day playback as a short film", kind: "poster" },
    { src: "/images/apps/hourstory/screenshot-08-sync.jpg", alt: "HourStory Sync dial showing where your days overlap", kind: "poster" },
    { src: "/images/apps/hourstory/screenshot-09-private.jpg", alt: "HourStory Private mode for moments only you can see", kind: "poster" },
  ],
  storeLinks: {
    ios: "https://apps.apple.com/us/app/hourstory-couples-journal/id6787663620",
  },
  accentColor: "couples",
  contactEmail: CONTACT_EMAIL,
  updatedAt: "2026-12-02",

  support: {
    intro: [
      "Answers to the most common HourStory questions are below. If yours isn't covered, email us and a person will reply, usually within 24 hours.",
    ],
    contactEmail: CONTACT_EMAIL,
    includeInEmail:
      "If something isn't working, include your phone model, your iOS version and the HourStory version (shown in Settings), plus what you tapped before it went wrong.",
    topics: [
      {
        question: "What is HourStory?",
        answer:
          "A private journal for two. You and one paired partner share small moments through the day (a photo, a short video, a voice note or a few words) and see each other's day unfold hour by hour. There is no public feed and no way for strangers to find you.",
      },
      {
        question: "How do I pair with my partner?",
        answer:
          "Every account has its own invite code. Share yours with your partner, or enter theirs. Pairing is one to one, so the person you pair with can't already be paired with someone else.",
      },
      {
        question: "Is HourStory free?",
        answer:
          "Yes. Every feature is free, and posting is free and ad-free until you pair. Once you're paired, each moment you post is unlocked by a short video ad, unless either of you has Premium. Marking an hour \u201cnothing special\u201d never needs an ad.",
      },
      {
        question: "Which platforms does HourStory support?",
        answer: "iPhone and iPad, from the App Store.",
      },
      {
        question: "What is a Snap?",
        answer:
          "A Snap is one moment tied to an hour of your day: a photo, a 5-second video, a voice note or a short note. Snaps appear on your shared timeline at the local hour they happened for the person who posted them.",
      },
      {
        question: "What is Private mode?",
        answer:
          "Snaps you mark Private are visible only to you. Your partner never sees them, whether you're paired or not.",
      },
      {
        question: "Who can see my Snaps and messages?",
        answer:
          "Only you and the one partner you're currently paired with. HourStory's backend security rules enforce this at the database level, not just in the app's screens.",
      },
      {
        question: "What happens if I unpair from my partner?",
        answer:
          "You can unpair any time from Settings. Your former partner immediately loses access to anything you post afterward. Content you already shared is only fully removed if one of you deletes your account.",
      },
      {
        question: "Is there a free trial of Premium?",
        answer:
          "When two partners pair, both get 3 days of full Premium. The yearly plan may also include a free trial, which is shown before you buy.",
      },
      {
        question: "What Premium plans are there?",
        answer:
          "Yearly ($49.99 a year) and Monthly ($8.99 a month), both renewing automatically, and Lifetime ($99.99, paid once). Prices are set by the App Store for your region and currency.",
      },
      {
        question: "Does my partner get Premium too?",
        answer:
          "Yes. If either of you has an active paid subscription, both accounts get Premium, with no ads, for as long as you stay paired and the subscription stays active.",
      },
      {
        question: "How do I cancel my subscription?",
        answer:
          "Subscriptions are billed and managed by Apple. On iPhone, open Settings \u2192 your name \u2192 Subscriptions and cancel HourStory. Cancel at least 24 hours before the current period ends to stop the next renewal. You keep Premium until the end of the period you paid for.",
      },
      {
        question: "How do refunds work?",
        answer:
          "Refunds follow Apple's policy and are requested from Apple. HourStory can't issue refunds directly.",
      },
      {
        question: "What notifications does HourStory send?",
        answer:
          "If you allow notifications: a gentle hourly nudge, and alerts when your partner posts a Snap, reacts to one of yours or sends you a message. You can change or turn them off in Settings or in your phone's settings.",
      },
      {
        question: "What is App Lock?",
        answer:
          "An optional lock that asks for Face ID, Touch ID or your passcode when you open HourStory. Your phone handles the check; HourStory never receives or stores biometric data.",
      },
      {
        question: "I'm not getting notifications. What should I check?",
        answer:
          "Make sure notifications for HourStory are allowed in your phone's Settings, and that Focus or Do Not Disturb isn't silencing them. If they still don't arrive, sign out and back in, which registers your device again. If that doesn't help, email us.",
      },
      {
        question: "What data does HourStory collect?",
        answer:
          "Your name and email, the Snaps and messages you create, your pairing details, your time-zone offset (so your partner's timeline lines up), a push-notification token and your subscription status. On the free plan, Google's ad SDK also receives device and ad information. The Privacy Policy lists everything.",
      },
      {
        question: "Does HourStory sell my data?",
        answer:
          "No. Your data is never sold, never used to train third-party AI models, and your Snaps, messages and captions are never shared with advertisers. The only ads are the short video ads before posting on the free plan, and Premium removes them.",
      },
      {
        question: "How do I delete my account?",
        answer:
          "In the app, open Settings \u2192 Delete Account. This permanently deletes every Snap you created (including its media), your profile and your shared chat thread, and unpairs you from your partner. It happens immediately and can't be undone.",
      },
      {
        question: "How do I get a copy of my data?",
        answer:
          "Email " + CONTACT_EMAIL + " from the address on your account. We reply within the time the law requires, generally within 30 days.",
      },
    ],
  },
  privacyPolicy: {
    "updatedAt": "2026-11-30",
    "intro": [
      "Hourstory is a private, two-person journal. It exists so you and one paired partner can capture small moments — a photo, a short video, a voice note, a few words — throughout the day, and see each other's day unfold hour by hour. There is no public feed, no stranger discovery, and no algorithmic timeline. Every feature is free. Once you're paired, a short video ad plays when you post a moment, unless either of you subscribes; ads never appear inside your timeline or chat.",
      "We collect as little as possible, share your content with no one but the two of you, and never sell it. This policy is written to comply with the Apple App Store and Google Play requirements, GDPR/UK GDPR, CCPA/CPRA, and COPPA."
    ],
    "sections": [
      {
        "heading": "Information we collect",
        "body": [
          "Account information: your name, email address, and password (processed by Firebase Authentication — never visible to us in plain text).",
          "Your content: the photos, short videos, voice notes, text entries, and captions you create (\"Snaps\"), plus the messages, photos, videos, and voice notes you send in your shared chat with your paired partner (\"Messages\").",
          "Partner-pairing data: your unique invite code, and — once paired — your partner's user ID and the date you paired.",
          "Presence & device data: when you last opened the app, your device's time-zone offset (so your partner's timeline lines up with your local time), and a device push-notification token.",
          "Subscription status: whether you're on the free plan or a paid one (yours or your partner's), and a subscription identifier from Apple/Google/RevenueCat used to verify entitlement. We never receive your card details — Apple or Google handles payment directly.",
          "Ad data (free plan only): when an ad is shown, Google's ad SDK receives information about your device and the ad — such as your IP address, device model, operating system, app version, and whether you watched or tapped the ad — and, only if you allow it, your device's advertising identifier. None of your content or account details is part of it.",
          "Biometric authentication (optional): if you enable App Lock with Face ID, Touch ID, or your passcode, your device's OS handles it entirely. We never receive, transmit, or store biometric data.",
          "Support emails: if you contact us, we keep that correspondence to help you and improve the app.",
          "Feedback (optional): if you send feedback, a bug report, or a feature request from Settings, we keep your message along with your app version and device type. It is not linked to your account, and we only receive your email address if you choose to let us reply."
        ]
      },
      {
        "heading": "What we do NOT collect",
        "body": [
          "No location or GPS data — we never request it.",
          "No location metadata in photos — EXIF location is stripped before upload.",
          "No advertising identifiers (IDFA / Android Advertising ID) on Premium. On the free plan they reach only Google's ad SDK, and on iPhone only if you allow it.",
          "No contacts, calendar, or other apps' data.",
          "No browsing history or web tracking.",
          "No health, financial, or government-ID data.",
          "No analytics or crash-reporting SDKs are integrated, and we never build a behavioral profile from your usage (the free plan's ad SDK is covered under \"Tracking & advertising\")."
        ]
      },
      {
        "heading": "How we use your information",
        "body": [
          "Only to: create and secure your account; let you and your paired partner see each other's Snaps and Messages, and no one else's; generate and validate invite codes; show accurate hourly timestamps across time zones; deliver push notifications about your partner's activity; process your subscription status; show the free plan's ads; respond to support requests; and keep the service secure and reliable.",
          "We never use your content or account data to train third-party AI models, build an advertising profile, or sell/rent it to data brokers."
        ]
      },
      {
        "heading": "How your content is shared",
        "body": [
          "Your Snaps and Messages are visible only to you and the single partner you are currently paired with. Private-mode content is visible only to you — never your partner, regardless of pairing status. There is no public feed, explore page, or search that surfaces anyone's content outside their pair. Our backend security rules enforce this at the database level, not just in the app's interface.",
          "If you unpair, your ex-partner immediately loses access to future content; previously shared content is only fully removed if either of you deletes your account."
        ]
      },
      {
        "heading": "Third-party service providers",
        "body": [
          "Google Firebase (Authentication, Cloud Firestore, Cloud Storage, Cloud Functions, Cloud Messaging) — account sign-in, database, media storage, backend logic, and push delivery.",
          "RevenueCat — subscription and entitlement management.",
          "Apple App Store / Google Play Billing — payment processing (card details are held entirely by Apple/Google, never by us).",
          "Google AdMob (free plan only) — shows the short video ads, asks for consent where the law requires it, and measures how the ads perform. How Google uses this data is explained at policies.google.com/technologies/partner-sites.",
          "Apart from Google AdMob on the free plan, we use no advertising network, no analytics-for-advertising SDK, and no data broker."
        ]
      },
      {
        "heading": "Push notifications",
        "body": [
          "If you allow notifications, your device receives a push token we store so we can notify you when your partner captures a Snap, reacts to one of yours, or sends a message. Disable notifications any time in your device settings; we remove the token when you sign out."
        ]
      },
      {
        "heading": "Data retention",
        "body": [
          "We keep your account and content for as long as your account is active. If you delete your account, your data is deleted as described below. We may retain minimal information where legally required to resolve disputes or enforce our agreements."
        ]
      },
      {
        "heading": "Deleting your data",
        "body": [
          "You can delete your account at any time from Settings → Delete Account. This removes your shared chat thread (for both of you) and unpairs you from your partner; permanently deletes every Snap you created, including its stored media; permanently deletes your profile document; and removes your authentication record.",
          "This action is immediate and cannot be undone. Your partner's own Snaps and profile are unaffected beyond losing the pairing link and shared chat history."
        ]
      },
      {
        "heading": "Data security",
        "body": [
          "We protect your data with encryption in transit (TLS); backend security rules that scope every read and write to the content's owner and, where applicable, their linked partner only; password-based re-authentication before sensitive actions like account deletion; and no storage of raw payment card data on our systems. No method of transmission or storage is 100% secure, but every part of the system is designed to minimize what could ever be exposed."
        ]
      },
      {
        "heading": "International data transfers",
        "body": [
          "Our infrastructure (Google Firebase / Google Cloud) may process and store data in the United States or other countries where Google operates data centers, relying on appropriate safeguards as implemented by our providers."
        ]
      },
      {
        "heading": "Your privacy rights",
        "body": [
          "Wherever you live, email support@fyizan.com to request a copy of your data, request correction of inaccurate data, request deletion (or use in-app account deletion directly), withdraw consent for optional features, or ask questions. We respond within the time required by applicable law (generally within 30 days).",
          "California residents (CCPA/CPRA): you may know, delete, correct, and opt out of \"sale or sharing\" of your personal information. We do not sell personal information. On the free plan, the device and ad information Google's ad SDK receives for personalised ads may count as \"sharing\"; you can opt out from Settings → Ad privacy choices, by declining tracking on iPhone, or by deleting your Advertising ID on Android. Premium involves no such sharing.",
          "EEA/UK/Switzerland residents (GDPR/UK GDPR): you additionally have the right to restrict or object to processing, receive your data in a portable format, and lodge a complaint with your local data protection authority."
        ]
      },
      {
        "heading": "Children's privacy",
        "body": [
          "Hourstory is not directed at children and is not intended for anyone under 13 (or the minimum age of digital consent in your country, which may be up to 16 in the EEA/UK). We do not knowingly collect information from children below the applicable minimum age; contact us if you believe this has happened."
        ]
      },
      {
        "heading": "Tracking & advertising",
        "body": [
          "Premium has no ads, and nothing in this section applies to it, nor to anyone not yet paired. Once you're paired, and unless either of you subscribes, each moment you post is unlocked by a short video ad from Google AdMob. Ads appear only when you choose to watch one, before a post — never inside your timeline, memories or chat — and your photos, videos, voice notes, messages and captions are never shared with Google or used for advertising.",
          "On iPhone, Apple's App Tracking Transparency prompt asks your permission before your advertising identifier (IDFA) can be used to personalise ads; you can change your answer any time in Settings → Privacy & Security → Tracking. If you decline, you still see ads, just not personalised ones. On Android, you can reset or delete your Advertising ID in your device's settings.",
          "Where the law requires it (for example in the EEA, the UK, Switzerland and some US states), Google's consent form asks for your choice before any ad is requested, and you can change it any time from Settings → Ad privacy choices."
        ]
      },
      {
        "heading": "Changes to this policy",
        "body": [
          "We may update this policy as the app evolves. Material changes update the date above and, where appropriate, are announced in the app. Continued use after an update means you accept the revised policy."
        ]
      },
      {
        "heading": "Contact",
        "body": [
          "Questions about your privacy? Email support@fyizan.com and we will help."
        ]
      }
    ]
  },
  termsOfService: {
    "updatedAt": "2026-11-30",
    "intro": [
      "By creating an account or otherwise using Hourstory, you agree to these Terms and the Privacy Policy above. If you do not agree, do not use the app."
    ],
    "sections": [
      {
        "heading": "Eligibility",
        "body": [
          "You must be at least 13 years old to use Hourstory (or the minimum age of digital consent in your country, if higher). By using the app, you represent that you meet this requirement."
        ]
      },
      {
        "heading": "Your account",
        "body": [
          "You are responsible for providing accurate information when you sign up, keeping your password confidential, all activity under your account, and notifying us promptly at support@fyizan.com if you suspect unauthorized access."
        ]
      },
      {
        "heading": "Description of the service",
        "body": [
          "Hourstory lets you capture Snaps tied to specific hours of your day, pair with one partner, and view each other's day. It includes an optional shared chat, a Private mode for entries only you can see, and an optional subscription that removes ads, described below. We may add, change, or remove features at any time."
        ]
      },
      {
        "heading": "Partner pairing & shared content",
        "body": [
          "Pairing is initiated by sharing your unique invite code with one other person, who must not already be paired with someone else. Once paired, non-private Snaps and chat Messages are visible to both of you — by pairing, you consent to this sharing.",
          "You may unpair at any time from Settings. Unpairing stops future sharing but does not retroactively delete content your partner already had access to, unless one of you deletes your account. You are solely responsible for confirming the identity and consent of the person you pair with."
        ]
      },
      {
        "heading": "Subscriptions, trials & payments",
        "body": [
          "Free plan: every feature of Hourstory is free, and so is posting until you pair. Once you're paired, each moment you post (other than marking an hour \"nothing special\") is unlocked by watching a short video ad, unless either of you subscribes.",
          "Premium plans: Yearly ($49.99/year, may include a free trial shown at purchase), Monthly ($8.99/month), and Lifetime ($99.99 one-time, non-renewing). Prices are set by the App Store/Play Store for your region and currency.",
          "Auto-renewal: Yearly and Monthly plans automatically renew unless canceled at least 24 hours before the current period ends. Your Apple ID or Google Play account is charged for renewal within 24 hours prior to the period's end, at the then-current price.",
          "Managing or canceling: subscriptions are billed and managed by Apple or Google, not by us directly. iOS: Settings → [your name] → Subscriptions. Android: Play Store → Profile → Payments & subscriptions.",
          "Refunds follow Apple/Google policy — we do not process them directly.",
          "Shared (\"via partner\") premium: if one partner has an active paid subscription, both paired accounts are ad-free for as long as the pairing and subscription remain active."
        ]
      },
      {
        "heading": "Your content & license grant",
        "body": [
          "You retain ownership of all content you create. By uploading a Snap or Message, you grant Hourstory a limited, worldwide, non-exclusive license solely to store, process, and display it to you and your paired partner, for as long as necessary to provide the service. This license ends when the content or your account is deleted."
        ]
      },
      {
        "heading": "Acceptable use",
        "body": [
          "Use Hourstory only for lawful, personal purposes. Do not: upload content that is illegal, obscene, harassing, defamatory, or violates someone else's rights; pair with someone without their knowledge or consent; attempt to access another user's account or data without authorization, or circumvent the app's security or entitlement systems; reverse-engineer or scrape the app; or use it in any way that violates applicable law. We may suspend or terminate accounts that violate these rules."
        ]
      },
      {
        "heading": "Intellectual property",
        "body": [
          "The Hourstory name, logo, app design, and underlying software are owned by us and protected by intellectual property law. These Terms grant no right to use our branding beyond using the app as intended."
        ]
      },
      {
        "heading": "Third-party services",
        "body": [
          "The app relies on third-party infrastructure (see the Privacy Policy). We are not responsible for the availability, content, or practices of third-party services beyond our reasonable control."
        ]
      },
      {
        "heading": "Termination",
        "body": [
          "You may stop using Hourstory or delete your account at any time. We may suspend or terminate your access if you violate these Terms, if required by law, or if we discontinue the service, with notice where practicable."
        ]
      },
      {
        "heading": "Availability & disclaimer of warranties",
        "body": [
          "Hourstory is provided \"as is\" and \"as available,\" without warranties of any kind, express or implied. We do not warrant the app will be uninterrupted, error-free, or secure, and we are not liable for lost or corrupted content. Keep your own backups of anything important."
        ]
      },
      {
        "heading": "Limitation of liability",
        "body": [
          "To the maximum extent permitted by law, Hourstory and Faizan Gillani are not liable for indirect, incidental, special, consequential, or punitive damages, or any loss of data, content, goodwill, or profits arising from your use of the app. Our total aggregate liability for any claim shall not exceed the greater of what you paid us in the prior 12 months or twenty U.S. dollars ($20). Some jurisdictions do not allow such limits, so some may not apply to you."
        ]
      },
      {
        "heading": "Indemnification",
        "body": [
          "You agree to indemnify and hold harmless Hourstory and Faizan Gillani from claims, damages, losses, or expenses arising from your violation of these Terms, your content, or your misuse of the app."
        ]
      },
      {
        "heading": "Governing law & dispute resolution",
        "body": [
          "These Terms are intended to apply globally, interpreted consistently with general, internationally recognized contract and consumer-protection principles. Nothing here overrides any mandatory consumer-protection right you have under the law of your own country or state, which always takes precedence.",
          "Before pursuing a formal claim, contact support@fyizan.com so we can try to resolve it informally. Unresolved disputes should be resolved in the courts or forum applicable to your place of residence, applying the consumer-protection law that would ordinarily apply to you, to the extent such rights cannot be waived."
        ]
      },
      {
        "heading": "Apple App Store terms",
        "body": [
          "If you downloaded Hourstory from the Apple App Store: this agreement is between you and Hourstory (Faizan Gillani) only, not Apple Inc., which is not responsible for the app or its content. Your license is non-transferable, for use only on an Apple-branded device you own or control, under the App Store's Usage Rules. Apple has no obligation to provide maintenance or support. If the app fails to conform to any warranty, you may notify Apple for a refund of the purchase price (if any); Apple has no further warranty obligation. Apple is not responsible for claims relating to the app, including product liability or legal compliance claims, or for investigating, defending, or settling third-party IP infringement claims about the app. You represent you are not located in a U.S.-embargoed country and are not on any U.S. prohibited/restricted party list. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you."
        ]
      },
      {
        "heading": "Google Play terms",
        "body": [
          "If you downloaded Hourstory from Google Play, your use is also subject to the Google Play Terms of Service. In-app purchases made through Google Play are governed by Google Play's own payment terms in addition to the subscription terms above."
        ]
      },
      {
        "heading": "Severability & entire agreement",
        "body": [
          "If any provision of these Terms is found unenforceable, the remaining provisions stay in force. These Terms, together with the Privacy Policy, are the entire agreement between you and us about the app, superseding any prior agreements."
        ]
      },
      {
        "heading": "Changes to these terms",
        "body": [
          "We may update these Terms as the app evolves. Material changes update the date above and, where appropriate, are announced in the app. Continued use after an update means you accept the revised Terms."
        ]
      },
      {
        "heading": "Contact",
        "body": [
          "Questions about these Terms or the Privacy Policy? Email support@fyizan.com."
        ]
      }
    ]
  },
};
