import { RepositoryGrid } from "@/components/repository-grid";
import { WaitlistForm } from "@/components/waitlist-form";
import { Reveal } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { getWaitlistTargets } from "@/lib/content/apps";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Repository",
  description:
    "Browse the Fyizan repository: every digital product we ship, organized by category, with screens, pricing and plain-language privacy details.",
  path: "/apps",
});

export default function AppsPage() {
  return (
    <div className="view">
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <span className="eyebrow">The repository</span>
          <SplitHeading
            className="page-h1"
            parts={[{ text: "Every digital product," }, { text: "on one shelf.", grad: true }]}
          />
          <p className="lede fade-in">Filter by category. Every product has a free way in.</p>
          <RepositoryGrid />
        </div>
      </section>

      <section className="section" id="waitlist">
        <div className="wrap">
          <Reveal className="card cta">
            <div>
              <h2>Be first when a product ships.</h2>
              <p>Pick an app and leave your email. You&rsquo;ll hear once, when it&rsquo;s available.</p>
            </div>
            <WaitlistForm targets={getWaitlistTargets()} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
