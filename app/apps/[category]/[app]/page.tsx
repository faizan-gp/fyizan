import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { AppCard } from "@/components/app-card";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { StatusPill } from "@/components/status-pill";
import { WaitlistForm } from "@/components/waitlist-form";
import { CheckList } from "@/components/motion/check-list";
import { FaqAccordion } from "@/components/motion/faq-accordion";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { ScreenCarousel } from "@/components/motion/screen-carousel";
import { StepTimeline } from "@/components/motion/step-timeline";
import { Tilt } from "@/components/motion/tilt";
import { getAllApps, getApp, getWaitlistTargets } from "@/lib/content/apps";
import { getCategory } from "@/lib/content/categories";
import { PLATFORM_LABEL, appAccentStyle, platformList } from "@/lib/content/labels";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd, faqJsonLd, softwareApplicationJsonLd } from "@/lib/seo/jsonld";

export function generateStaticParams() {
  return getAllApps().map((app) => ({ category: app.categorySlug, app: app.slug }));
}

type Params = Promise<{ category: string; app: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { category: categorySlug, app: appSlug } = await params;
  const app = getApp(categorySlug, appSlug);
  if (!app) return {};
  return buildMetadata({
    title: `${app.name} — ${app.tagline}`,
    description: app.summary,
    path: `/apps/${categorySlug}/${appSlug}`,
  });
}

export default async function AppPage({ params }: { params: Params }) {
  const { category: categorySlug, app: appSlug } = await params;
  const app = getApp(categorySlug, appSlug);
  const category = getCategory(categorySlug);
  if (!app || !category) notFound();

  const name = app.shortName ?? app.name;
  const base = `/apps/${category.slug}/${app.slug}`;
  const crumbs = [
    { name: "Apps", path: "/apps" },
    { name: category.name, path: `/apps/${category.slug}` },
    { name, path: base },
  ];
  const shots = app.screenshots ?? [];
  const targets = getWaitlistTargets();
  const others = getAllApps().filter((other) => other.slug !== app.slug);
  const legalLinks = [
    app.privacyPolicy && { href: `${base}/privacy`, label: "Privacy Policy" },
    app.termsOfService && { href: `${base}/terms`, label: "Terms & Conditions" },
    app.support && { href: `${base}/support`, label: "Support" },
    app.accountDeletion && { href: `${base}/delete-account`, label: "Delete Account" },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  return (
    <div className="view" style={appAccentStyle(app.accentColor)}>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <JsonLd data={softwareApplicationJsonLd(app, category)} />
      <JsonLd data={faqJsonLd(app.faq)} />

      <section className="d-hero">
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <div className="d-grid">
            <div>
              <div className="d-title">
                {app.icon && <Image src={app.icon.src} alt={app.icon.alt} width={168} height={168} priority />}
                <div>
                  <h1>{name}</h1>
                  <p className="d-sub">{app.subtitle ?? category.name}</p>
                </div>
              </div>
              <h2 className="tagline">{app.tagline}</h2>
              <div className="d-meta">
                <StatusPill status={app.status} />
                {app.platforms.map((platform) => (
                  <span key={platform} className="pill plain">
                    {PLATFORM_LABEL[platform]}
                  </span>
                ))}
                {app.subtitle && <span className="pill plain">{category.name}</span>}
              </div>
              {app.waitlistEnabled && <WaitlistForm targets={targets} only={app.slug} surface />}
              {app.storeLinks?.ios && (
                <p>
                  <a className="btn" href={app.storeLinks.ios} rel="noopener">
                    Download on the App Store
                  </a>
                </p>
              )}
            </div>

            <div className="d-art">
              <div className="blob" />
              {shots.length === 1 && shots[0].kind === "phone" && (
                <div className="phone floaty">
                  <Image src={shots[0].src} alt={shots[0].alt} width={1320} height={2868} sizes="300px" priority />
                </div>
              )}
              {shots.length > 1 && (
                <div className="pair floaty">
                  {shots.slice(0, 2).map((shot, index) => (
                    <div key={shot.src} className={`shot p${index + 1}`}>
                      <Image src={shot.src} alt={shot.alt} width={1179} height={2556} sizes="(max-width: 960px) 45vw, 270px" priority />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">How it works</span>
            <h2>{app.headlines.steps}</h2>
          </Reveal>
          <Reveal>
            <StepTimeline steps={app.loop} shots={shots.map(({ src, alt }) => ({ src, alt }))} />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Features</span>
            <h2>Everything {name} does.</h2>
          </Reveal>
          <RevealGroup className="features">
            {app.features.map((feature) => (
              <RevealItem key={feature.title}>
                <Tilt className="feature-tilt" max={6}>
                  <div className="card feature">
                    <div className="chip-ic wiggle">
                      <Icon name={feature.icon} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </Tilt>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {shots.length > 1 && (
        <section className="section tight">
          <div className="wrap">
            <Reveal className="sec-head">
              <span className="eyebrow">Screens</span>
              <h2>Drag through the screens.</h2>
            </Reveal>
            <ScreenCarousel shots={shots.map(({ src, alt }) => ({ src, alt }))} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <Reveal className="card privacy">
            <div>
              <span className="eyebrow">Privacy</span>
              <h2>Built to keep your data private.</h2>
              <div className="shield-pulse" aria-hidden="true">
                <Icon name="shield" />
              </div>
            </div>
            <CheckList items={app.privacyHighlights} />
          </Reveal>
        </div>
      </section>

      {app.pricing && app.pricing.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Reveal className="sec-head">
              <span className="eyebrow">Pricing</span>
              <h2>{app.headlines.pricing}</h2>
            </Reveal>
            <RevealGroup className="tiers">
              {app.pricing.map((tier, index) => {
                const highlighted = app.pricing!.length > 1 && index === app.pricing!.length - 1;
                const badge = tier.badge ?? tier.price;
                return (
                  <RevealItem key={tier.tier} className={`card tier ${highlighted ? "hl" : ""}`.trim()}>
                    <h3>
                      {tier.tier}
                      {badge && <span className="pill">{badge}</span>}
                    </h3>
                    <ul>
                      {tier.features.map((feature) => (
                        <li key={feature}>
                          <Icon name="check" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </RevealItem>
                );
              })}
            </RevealGroup>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <Reveal className="sec-head">
            <span className="eyebrow">Questions</span>
            <h2>Common questions.</h2>
          </Reveal>
          <FaqAccordion items={app.faq} />
        </div>
      </section>

      {app.waitlistEnabled && (
        <section className="section" id="waitlist">
          <div className="wrap">
            <div className="card cta">
              <div>
                <h2>Get {name} the day it ships.</h2>
                <p>
                  Leave your email and you&rsquo;ll hear once, when it&rsquo;s available on {platformList(app.platforms)}.
                </p>
              </div>
              <WaitlistForm targets={targets} only={app.slug} />
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="section tight">
          <div className="wrap">
            <Reveal className="sec-head">
              <span className="eyebrow">More from the repository</span>
              <h2>Keep browsing.</h2>
            </Reveal>
            <RevealGroup className="app-grid">
              {others.map((other) => (
                <RevealItem key={other.slug}>
                  <Tilt>
                    <AppCard app={other} />
                  </Tilt>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      {legalLinks.length > 0 && (
        <section className="section tight">
          <div className="wrap">
            <span className="eyebrow">Legal &amp; support</span>
            <div className="legal-links" style={{ marginTop: 14 }}>
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
