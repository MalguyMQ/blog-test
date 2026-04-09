"use client";

import { useState, useEffect, useRef } from "react";
import { buildShortcatUrl } from "@/lib/shortcat-links";
import { getCookie, setCookie, recordShortcatClick } from "@/lib/cookies";
import {
  trackAppBannerImpression,
  trackAppBannerClick,
  trackAppBannerDismiss,
} from "@/lib/analytics";

interface DownloadBannerProps {
  articleSlug: string;
}

export default function DownloadBanner({ articleSlug }: DownloadBannerProps) {
  const [visible, setVisible] = useState(false);
  const impressionFired = useRef(false);

  useEffect(() => {
    if (!getCookie("shortcat_clicked")) {
      setVisible(true);
      if (!impressionFired.current) {
        impressionFired.current = true;
        trackAppBannerImpression({ articleSlug, bannerType: "download_banner" });
      }
    }
  }, [articleSlug]);

  if (!visible) return null;

  const desktopUrl = buildShortcatUrl({
    articleSlug,
    ctaType: "download_banner",
    placement: "bottom",
  });

  const mobileUrl = buildShortcatUrl({
    articleSlug,
    ctaType: "download_banner",
    placement: "top",
  });

  function handleClick() {
    recordShortcatClick(articleSlug, "download_banner");
    trackAppBannerClick({ articleSlug, bannerType: "download_banner" });
    setVisible(false);
  }

  function handleDismiss() {
    setCookie("shortcat_clicked", "1", 30);
    trackAppBannerDismiss({ articleSlug, bannerType: "download_banner" });
    setVisible(false);
  }

  return (
    <>
      {/* Mobile: sticky top */}
      <div className="fixed top-0 left-0 right-0 z-50 md:hidden bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-3 flex items-center justify-between shadow-lg">
        <a
          href={mobileUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="flex-1 flex items-center gap-2 text-sm font-medium"
        >
          <span>🎬</span>
          <span>Stream romance anime free — Download Shortcat</span>
        </a>
        <button
          onClick={handleDismiss}
          className="ml-2 p-1 text-white/80 hover:text-white"
          aria-label="Dismiss banner"
        >
          ✕
        </button>
      </div>

      {/* Desktop: sticky bottom */}
      <div className="hidden md:flex fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 items-center justify-center gap-4 shadow-lg">
        <span className="text-sm font-medium">
          Short episodes, big feelings. Get the app.
        </span>
        <a
          href={desktopUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleClick}
          className="bg-white text-pink-600 font-semibold text-sm px-4 py-1.5 rounded-full hover:bg-pink-50 transition-colors"
        >
          Download Shortcat
        </a>
        <button
          onClick={handleDismiss}
          className="ml-2 p-1 text-white/80 hover:text-white"
          aria-label="Dismiss banner"
        >
          ✕
        </button>
      </div>
    </>
  );
}
