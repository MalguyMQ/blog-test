"use client";

import { useEffect, useRef } from "react";
import { buildShortcatUrl } from "@/lib/shortcat-links";
import { recordShortcatClick } from "@/lib/cookies";
import { trackCtaImpression, trackNotifyClick } from "@/lib/analytics";

interface NotifyButtonProps {
  animeTitle?: string;
  articleSlug: string;
  placement: "post_article" | "sidebar";
}

export default function NotifyButton({
  animeTitle,
  articleSlug,
  placement,
}: NotifyButtonProps) {
  const impressionFired = useRef(false);
  const url = buildShortcatUrl({
    articleSlug,
    ctaType: "notify",
    placement,
  });

  useEffect(() => {
    if (!impressionFired.current) {
      impressionFired.current = true;
      trackCtaImpression({ ctaType: "notify", placement, articleSlug });
    }
  }, [placement, articleSlug]);

  function handleClick() {
    recordShortcatClick(articleSlug, "notify");
    trackNotifyClick({ articleSlug });
  }

  const label = animeTitle
    ? `Get alerts for ${animeTitle}`
    : "Notify Me When New Episodes Drop";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="inline-flex items-center gap-2 bg-amber-500 text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-amber-600 transition-colors"
    >
      <span>🔔</span>
      <span>{label}</span>
    </a>
  );
}
