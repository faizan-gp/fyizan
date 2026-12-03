import type { App, Category } from "@/lib/content/types";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

// Builder functions for JSON-LD, each fed by the same content record the
// page renders from — so structured data can never drift out of sync with
// visible content. See seo-strategy.md §6 and architecture.md §5.

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type JsonLdObject = Record<string, any>;

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    image: absoluteUrl("/logo.png"),
  };
}

export function softwareApplicationJsonLd(app: App, category: Category): JsonLdObject {
  const url = absoluteUrl(`/apps/${category.slug}/${app.slug}`);
  // Only tiers with a known numeric price become Offers. A tier priced in
  // the store (a subscription, a one-time purchase) has no amount here, and
  // publishing it as "0" would state a false price.
  const offers = (app.pricing ?? [])
    .filter((tier) => tier.amount !== undefined)
    .map((tier) => ({
      "@type": "Offer",
      name: tier.tier,
      price: tier.amount,
      priceCurrency: "USD",
    }));
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    url,
    description: app.summary,
    applicationCategory: category.name,
    operatingSystem: app.platforms.join(", "),
    creator: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    ...(app.icon ? { image: absoluteUrl(app.icon.src) } : {}),
    ...(offers.length > 0 ? { offers } : {}),
  };
}

export function faqJsonLd(faq: App["faq"]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
