/**
 * Facts about Repro that appear on many pages. Change them here, not in
 * the pages.
 */
export const site = {
  /** For links in metadata and the sitemap. Set NEXT_PUBLIC_SITE_URL to build for another address. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://repro.mantitup.tech",
} as const;
