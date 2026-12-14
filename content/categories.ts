import type { Category } from "@/lib/content/types";

// App category taxonomy — see requirements.md §5 and seo-strategy.md §3.
// A category is added only once an app in it is ready to ship its own
// landing page (requirements.md §2 non-goals).

export const categories: Category[] = [
  {
    slug: "money",
    name: "Money & Spending Decisions",
    description:
      "Apps that turn a price into something you can actually feel before you pay it — built for the moment right before a purchase, and the moment right after.",
    accentColor: "money",
  },
  {
    slug: "utilities",
    name: "Phone Utilities",
    description:
      "Small, focused tools that take care of the everyday housekeeping on your phone — working entirely on-device, with no account required.",
    accentColor: "utility",
  },
  {
    slug: "couples",
    name: "Couples & Relationships",
    description:
      "Private tools for two people, where everything is shared only with the one person you choose, and only when you choose to share it.",
    accentColor: "couples",
  },
  {
    slug: "productivity",
    name: "Journal & Productivity",
    description:
      "Apps for keeping hold of your days: what happened, what's left to do and what you want to come back to.",
    accentColor: "productivity",
  },
];
