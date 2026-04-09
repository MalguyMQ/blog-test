export type CtaType = "download_banner" | "deep_link" | "watchlist" | "notify";
export type Placement =
  | "top"
  | "bottom"
  | "inline"
  | "sidebar"
  | "post_article"
  | "sticky_banner";

const APP_STORE_URL =
  "https://apps.apple.com/app/shortcat/id6756181744";

const UNIVERSAL_LINK_BASE = "https://shortcat.app";

interface ShortcatUrlParams {
  articleSlug: string;
  ctaType: CtaType;
  placement: Placement;
  animeSlug?: string;
}

const ctaTypeToUtmSlug: Record<CtaType, string> = {
  download_banner: "download-banner",
  deep_link: "deep-link",
  watchlist: "watchlist",
  notify: "notify",
};

const placementToUtmSlug: Record<Placement, string> = {
  top: "top",
  bottom: "bottom",
  inline: "inline",
  sidebar: "sidebar",
  post_article: "post-article",
  sticky_banner: "sticky-banner",
};

function buildUtmParams(params: ShortcatUrlParams): URLSearchParams {
  return new URLSearchParams({
    utm_source: "sortiemanga",
    utm_medium: "blog",
    utm_campaign: params.articleSlug,
    utm_content: `${ctaTypeToUtmSlug[params.ctaType]}-${placementToUtmSlug[params.placement]}`,
  });
}

export function buildShortcatUrl(params: ShortcatUrlParams): string {
  const utm = buildUtmParams(params);
  return `${APP_STORE_URL}?${utm.toString()}`;
}

export function buildDeepLinkUrl(params: ShortcatUrlParams): string {
  if (!params.animeSlug) {
    return buildShortcatUrl(params);
  }
  const utm = buildUtmParams(params);
  return `${UNIVERSAL_LINK_BASE}/anime/${params.animeSlug}?${utm.toString()}`;
}
