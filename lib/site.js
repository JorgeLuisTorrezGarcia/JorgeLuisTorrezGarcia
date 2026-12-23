const siteUrl = process.env.SITE_URL?.trim();

export const siteOrigin = siteUrl ? new URL(siteUrl).origin : undefined;
export const siteName = "Jorge Luis Torrez Garcia";
export const simuPath = "/proyectos/simu/";
export const bnbPath = "/proyectos/bnb/";

export function pageMetadata({ path, title, description, type = "website" }) {
  const url = siteOrigin ? new URL(path, siteOrigin).href : undefined;

  return {
    title,
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title,
      description,
      siteName,
      locale: "es_BO",
      type,
      url,
    },
  };
}
