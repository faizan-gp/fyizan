import { ButtonLink } from "@/components/button-link";
import { Icon } from "@/components/icons";
import { WaitlistForm } from "@/components/waitlist-form";
import { RepositoryGrid } from "@/components/repository-grid";
import { AppExplorer, type ExplorerApp } from "@/components/motion/app-explorer";
import { Counter } from "@/components/motion/counter";
import { HeroOrbit, type OrbitApp } from "@/components/motion/hero-orbit";
import { Marquee } from "@/components/motion/marquee";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { getAllApps, getWaitlistTargets } from "@/lib/content/apps";
import { getAllCategories, getCategory } from "@/lib/content/categories";
import { STATUS_LABEL, platformList } from "@/lib/content/labels";
import type { IconName } from "@/lib/content/types";
import { buildMetadata } from "@/lib/seo/metadata";
import { accentVar } from "@/lib/theme";
import { SITE_DESCRIPTION, SITE_TAGLINE } from "@/lib/site";

export const metadata = buildMetadata({
  title: `Fyizan — ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  path: "/",
});

const PRINCIPLES: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Never sold", text: "Personal data is never sold to data brokers." },
  { icon: "lock", title: "Private by default", text: "Each app collects only what it needs, and says so." },
  { icon: "device", title: "Accounts when needed", text: "Solo apps work without one. Couples apps connect two phones." },
  { icon: "tag", title: "Free to start", text: "Every product has a free way in, priced up front." },
];

export default function HomePage() {
  const apps = getAllApps();
  const targets = getWaitlistTargets();
  const href = (slug: string, cat: string) => `/apps/${cat}/${slug}`;

  const orbit: OrbitApp[] = apps.map((app) => ({
    slug: app.slug,
    name: app.shortName ?? app.name,
    href: href(app.slug, app.categorySlug),
    icon: app.icon?.src,
    accent: accentVar(app.accentColor),
    category: getCategory(app.categorySlug)?.name ?? "",
    spotlight: app.spotlight,
  }));

  const explorer: ExplorerApp[] = apps.map((app) => ({
    slug: app.slug,
    name: app.shortName ?? app.name,
    href: href(app.slug, app.categorySlug),
    icon: app.icon?.src,
    accent: accentVar(app.accentColor),
    highlights: app.highlights,
    rows: [
      { icon: "layers", label: "Category", value: getCategory(app.categorySlug)?.name ?? "" },
      { icon: "device", label: "Platforms", value: platformList(app.platforms) },
      { icon: "gauge", label: "Status", value: STATUS_LABEL[app.status] },
      { icon: "tag", label: "Pricing", value: app.pricingModel },
      { icon: "lock", label: "Your data", value: app.dataNote },
      { icon: "ban", label: "Ads", value: app.ads ?? "None" },
    ],
  }));

  const platforms = new Set(apps.flatMap((app) => app.platforms));
  const live = apps.filter((app) => app.status === "live").length;
  const ticker = apps.flatMap((app) => [app.shortName ?? app.name, ...app.highlights]);

  return (
    <div className="view">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <span className="pill">
              <Icon name="sparkles" /> The Fyizan repository
            </span>
            <SplitHeading parts={[{ text: "A repository of" }, { text: "digital products.", grad: true }]} />
            <p className="lede fade-in">Focused apps for money, phones, relationships and your day. Pick one up and look around.</p>
            <div className="cta-row fade-in">
              <ButtonLink href="#repository" arrow>
                Browse the repository
              </ButtonLink>
              <ButtonLink href="#waitlist" variant="ghost">
                Join a waitlist
              </ButtonLink>
            </div>
            <div className="stats fade-in">
              <Counter value={apps.length} label="products" />
              <Counter value={getAllCategories().length} label="categories" />
              <Counter value={platforms.size} label="platforms" />
              <Counter value={live} label="live now" />
            </div>
          </div>
          <HeroOrbit apps={orbit} />
        </div>
      </section>

      <Marquee items={ticker} />

      <section className="section" id="repository">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">The repository</span>
            <h2>Every product, one shelf.</h2>
          </Reveal>
          <RepositoryGrid />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">At a glance</span>
            <h2>Flip through the specs.</h2>
          </Reveal>
          <Reveal>
            <AppExplorer apps={explorer} />
          </Reveal>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">House rules</span>
            <h2>Four promises every product keeps.</h2>
          </Reveal>
          <RevealGroup className="principles">
            {PRINCIPLES.map((item, i) => (
              <RevealItem key={item.title} className="card principle">
                <div className="chip-ic orbit-ic" style={{ animationDelay: `${i * -1.5}s` }}>
                  <Icon name={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section" id="waitlist">
        <div className="wrap">
          <Reveal className="card cta">
            <div>
              <h2>Be first when a product ships.</h2>
              <p>Pick an app and leave your email. You&rsquo;ll hear once, when it&rsquo;s available.</p>
            </div>
            <WaitlistForm targets={targets} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

