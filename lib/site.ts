const DEFAULT_SITE_URL = "https://simplydevineenterprises.com";

/**
 * Railway env vars are sometimes set to a bare domain (e.g. "getbizleadstoday.com")
 * without a scheme, which throws inside `new URL()`. Normalize before using it as
 * an absolute URL anywhere (metadataBase, email links, etc).
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;
  return /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
}
