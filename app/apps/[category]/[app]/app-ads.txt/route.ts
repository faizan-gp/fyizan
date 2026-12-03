import { readFile } from "node:fs/promises";
import path from "node:path";
import { getAllApps } from "@/lib/content/apps";

// Serves the same app-ads.txt as the site root (public/app-ads.txt) at
// /apps/<category>/<app>/app-ads.txt, so there is a single source of truth.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllApps().map((app) => ({ category: app.categorySlug, app: app.slug }));
}

export async function GET() {
  const body = await readFile(path.join(process.cwd(), "public", "app-ads.txt"), "utf8");
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
