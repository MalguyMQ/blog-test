"use client";

import { useEffect, useRef } from "react";
import { buildDeepLinkUrl } from "@/lib/shortcat-links";
import { recordShortcatClick } from "@/lib/cookies";
import { trackCtaImpression, trackWatchlistClick } from "@/lib/analytics";

interface WatchlistButtonProps {
  animeSlug: string;
  animeTitle: string;
  articleSlug: string;
  placement: "post_article" | "sidebar";
}

export default function WatchlistButton({
  animeSlug,
  animeTitle,
  articleSlug,
  placement,
}: WatchlistButtonProps) {
  const impressionFired = useRef(false);
  const url = buildDeepLinkUrl({
    articleSlug,
    ctaType: "watchlist",
    placement,
    animeSlug,
  });

  useEffect(() => {
    if (!impressionFired.current) {
      impressionFired.current = true;
      trackCtaImpression({ ctaType: "watchlist", placement, articleSlug });
    }
  }, [placement, articleSlug]);

  function handleClick() {
    recordShortcatClick(articleSlug, "watchlist");
    trackWatchlistClick({ animeId: animeSlug, articleSlug });
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="inline-flex items-center gap-2 bg-purple-600 text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-purple-700 transition-colors"
    >
      <span>📋</span>
      <span>Add {animeTitle} to My Watchlist</span>
    </a>
  );
}
