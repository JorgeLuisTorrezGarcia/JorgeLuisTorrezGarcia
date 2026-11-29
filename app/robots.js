import { siteOrigin } from "../lib/site.js";

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(siteOrigin ? { sitemap: new URL("/sitemap.xml", siteOrigin).href } : {}),
  };
}
