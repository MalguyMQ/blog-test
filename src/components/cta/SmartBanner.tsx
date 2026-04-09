"use client";

import { useState, useEffect, useRef } from "react";
import { buildShortcatUrl } from "@/lib/shortcat-links";
import {
  shouldShowSmartBanner,
  dismissSmartBanner,
  recordShortcatClick,
} from "@/lib/cookies";
import {
  trackAppBannerImpression,
  trackAppBannerClick,
  trackAppBannerDismiss,
} from "@/lib/analytics";

interface SmartBannerProps {
  articleSlug: string;
}

export default function SmartBanner({ articleSlug }: SmartBannerProps) {
  const [visible, setVisible] = useState(false);
  const [animating, setAnimating] = useState(false);
  const impressionFired = useRef(false);

  useEffect(() => {
    if (window.innerWidth > 768) return;
    if (shouldShowSmartBanner()) {
      setVisible(true);
      requestAnimationFrame(() => setAnimating(true));
      if (!impressionFired.current) {
        impressionFired.current = true;
        trackAppBannerImpression({ articleSlug, bannerType: "smart_banner" });
      }
    }
  }, [articleSlug]);

  if (!visible) return null;

  const url = buildShortcatUrl({
    articleSlug,
    ctaType: "download_banner",
    placement: "sticky_banner",
  });

  function handleDismiss() {
    setAnimating(false);
    trackAppBannerDismiss({ articleSlug, bannerType: "smart_banner" });
    setTimeout(() => {
      dismissSmartBanner();
      setVisible(false);
    }, 200);
  }

  function handleClick() {
    recordShortcatClick(articleSlug, "smart_banner");
    trackAppBannerClick({ articleSlug, bannerType: "smart_banner" });
    setVisible(false);
  }

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 md:hidden h-16 bg-white border-t border-gray-200 shadow-[0_-2px_10px_rgba(0,0,0,0.1)] flex items-center px-4 gap-3 transition-transform duration-300 ease-out ${
        animating ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white text-lg shrink-0">
        🎬
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-900 truncate">Shortcat</p>
        <p className="text-xs text-gray-500 truncate">Stream short anime free</p>
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="bg-pink-600 text-white text-xs font-semibold px-4 py-1.5 rounded-full hover:bg-pink-700 transition-colors shrink-0"
      >
        GET
      </a>
      <button
        onClick={handleDismiss}
        className="text-gray-400 hover:text-gray-600 p-1 shrink-0"
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  );
}
