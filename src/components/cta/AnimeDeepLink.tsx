"use client";

import { useEffect, useRef } from "react";
import { buildDeepLinkUrl } from "@/lib/shortcat-links";
import { recordShortcatClick } from "@/lib/cookies";
import {
  trackCtaImpression,
  trackCtaClick,
  trackShortcatLinkClick,
} from "@/lib/analytics";

interface AnimeDeepLinkProps {
  animeSlug: string;
  animeTitle: string;
  articleSlug: string;
  placement: "inline" | "post_article";
}

export default function AnimeDeepLink({
  animeSlug,
  animeTitle,
  articleSlug,
  placement,
}: AnimeDeepLinkProps) {
  const impressionFired = useRef(false);
  const url = buildDeepLinkUrl({
    articleSlug,
    ctaType: "deep_link",
    placement,
    animeSlug,
  });

  useEffect(() => {
    if (!impressionFired.current) {
      impressionFired.current = true;
      trackCtaImpression({ ctaType: "deep_link", placement, articleSlug });
    }
  }, [placement, articleSlug]);

  function handleClick() {
    recordShortcatClick(articleSlug, "deep_link");
    trackCtaClick({
      ctaType: "deep_link",
      placement,
      articleSlug,
      destinationUrl: url,
    });
    trackShortcatLinkClick({
      animeId: animeSlug,
      linkType: "deep_link",
      articleSlug,
    });
  }

  if (placement === "inline") {
    return (
      <div className="my-6 rounded-xl border border-pink-100 bg-pink-50/50 p-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">Free on Shortcat — available now</p>
          <p className="font-semibold text-gray-900">{animeTitle}</p>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="shrink-0 bg-pink-600 text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-pink-700 transition-colors"
        >
          Watch on Shortcat →
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 p-6 text-white text-center">
      <p className="text-lg font-bold">Watch {animeTitle} on Shortcat</p>
      <p className="mt-1 text-pink-100 text-sm">
        Free on Shortcat — available now
      </p>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="mt-4 inline-block bg-white text-pink-600 font-semibold text-sm px-5 py-2 rounded-full hover:bg-pink-50 transition-colors"
      >
        Watch on Shortcat →
      </a>
    </div>
  );
}
