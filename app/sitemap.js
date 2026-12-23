import { bnbPath, siteOrigin, simuPath } from "../lib/site.js";

export const dynamic = "force-static";

export default function sitemap() {
  if (!siteOrigin) return [];

  return ["/", simuPath, bnbPath].map((path) => ({
    url: new URL(path, siteOrigin).href,
  }));
}
