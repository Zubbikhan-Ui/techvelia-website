export const SITE_ORIGIN = "https://www.techvelia.com";

export function pageSeo(path: string) {
  const url = new URL(path, SITE_ORIGIN).toString();
  return { alternates: { canonical: url }, openGraph: { url, siteName: "Techvelia", type: "website" as const } };
}
