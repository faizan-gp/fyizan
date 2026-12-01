import { AppCard } from "./app-card";
import { AppCatalog } from "./app-catalog";
import { Tilt } from "./motion/tilt";
import { getAllApps } from "@/lib/content/apps";
import { getAllCategories } from "@/lib/content/categories";

// The filterable repository of every app. Cards are rendered here on the
// server and handed to the client-side filter as finished markup.
export function RepositoryGrid() {
  const apps = getAllApps();
  const categories = getAllCategories()
    .map(({ slug, name }) => ({ slug, name, count: apps.filter((a) => a.categorySlug === slug).length }))
    .filter((c) => c.count > 0);
  const items = apps.map((app) => ({
    key: app.slug,
    categorySlug: app.categorySlug,
    card: (
      <Tilt>
        <AppCard app={app} />
      </Tilt>
    ),
  }));
  return <AppCatalog categories={categories} items={items} />;
}
