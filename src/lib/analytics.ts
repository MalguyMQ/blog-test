"use client";

import posthog from "posthog-js";

let initialized = false;

export function initAnalytics() {
  if (initialized) return;
  if (typeof window === "undefined") return;

  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (!key) return;

  // Respect Do Not Track
  if (navigator.doNotTrack === "1") return;

  posthog.init(key, {
    api_host: "https://us.i.posthog.com",
    capture_pageview: true,
    capture_pageleave: true,
    persistence: "localStorage+cookie",
    respect_dnt: true,
  });

  initialized = true;
}

export function isAnalyticsReady(): boolean {
  return initialized;
}

// ── Event helpers ──────────────────────────────────────────────

export function trackCtaImpression(props: {
  ctaType: string;
  placement: string;
  articleSlug: string;
}) {
  if (!initialized) return;
  posthog.capture("cta_impression", props);
}

export function trackCtaClick(props: {
  ctaType: string;
  placement: string;
  articleSlug: string;
  destinationUrl: string;
}) {
  if (!initialized) return;
  posthog.capture("cta_click", props);
}

export function trackShortcatLinkClick(props: {
  animeId: string;
  linkType: string;
  articleSlug: string;
}) {
  if (!initialized) return;
  posthog.capture("shortcat_link_click", props);
}

export function trackScrollDepth(props: {
  milestone: number;
  articleSlug: string;
}) {
  if (!initialized) return;
  posthog.capture("scroll_depth", {
    milestone: `${props.milestone}%`,
    articleSlug: props.articleSlug,
  });
}

export function trackArticleReadComplete(props: {
  articleSlug: string;
  timeOnPageMs: number;
}) {
  if (!initialized) return;
  posthog.capture("article_read_complete", {
    articleSlug: props.articleSlug,
    timeOnPage: Math.round(props.timeOnPageMs / 1000),
  });
}

export function trackAppBannerImpression(props: {
  articleSlug: string;
  bannerType: string;
}) {
  if (!initialized) return;
  posthog.capture("app_banner_impression", props);
}

export function trackAppBannerClick(props: {
  articleSlug: string;
  bannerType: string;
}) {
  if (!initialized) return;
  posthog.capture("app_banner_click", props);
}

export function trackAppBannerDismiss(props: {
  articleSlug: string;
  bannerType: string;
}) {
  if (!initialized) return;
  posthog.capture("app_banner_dismiss", props);
}

export function trackWatchlistClick(props: {
  animeId: string;
  articleSlug: string;
}) {
  if (!initialized) return;
  posthog.capture("watchlist_click", props);
}

export function trackNotifyClick(props: { articleSlug: string }) {
  if (!initialized) return;
  posthog.capture("notify_click", props);
}
