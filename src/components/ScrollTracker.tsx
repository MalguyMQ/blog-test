"use client";

import { useEffect, useRef } from "react";
import { trackScrollDepth, trackArticleReadComplete } from "@/lib/analytics";

interface ScrollTrackerProps {
  articleSlug: string;
}

export default function ScrollTracker({ articleSlug }: ScrollTrackerProps) {
  const firedRef = useRef(new Set<number>());
  const startTimeRef = useRef(Date.now());

  useEffect(() => {
    firedRef.current = new Set();
    startTimeRef.current = Date.now();

    const milestones = [25, 50, 75, 100];

    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const pct = Math.min(100, Math.round((scrollTop / docHeight) * 100));

      for (const m of milestones) {
        if (pct >= m && !firedRef.current.has(m)) {
          firedRef.current.add(m);
          trackScrollDepth({ milestone: m, articleSlug });

          if (m === 100) {
            trackArticleReadComplete({
              articleSlug,
              timeOnPageMs: Date.now() - startTimeRef.current,
            });
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [articleSlug]);

  return null;
}
