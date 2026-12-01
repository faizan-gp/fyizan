import { notFound } from "next/navigation";
import { AppCard } from "@/components/app-card";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { SplitHeading } from "@/components/motion/split-heading";
import { Tilt } from "@/components/motion/tilt";
import { JsonLd } from "@/components/json-ld";
import { getAllCategories, getCategory } from "@/lib/content/categories";
import { getAppsByCategory } from "@/lib/content/apps";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/jsonld";

export function generateStaticParams() {
  return getAllCategories().map((category) => ({ category: category.slug }));
}

type Params = Promise<{ category: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return buildMetadata({
    title: category.name,
    description: category.description,
    path: `/apps/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const apps = getAppsByCategory(category.slug);
  const crumbs = [
    { name: "Apps", path: "/apps" },
    { name: category.name, path: `/apps/${category.slug}` },
  ];

  return (
    <div className="view">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <section className="hero" style={{ paddingBottom: 40 }}>
        <div className="wrap">
          <Breadcrumbs items={crumbs} />
          <SplitHeading className="page-h1" parts={[{ text: category.name }]} />
          <p className="lede fade-in">{category.description}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 8 }}>
        <div className="wrap">
          <RevealGroup className="app-grid">
            {apps.map((app) => (
              <RevealItem key={app.slug}>
                <Tilt>
                  <AppCard app={app} />
                </Tilt>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </div>
  );
}
