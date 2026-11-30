"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { sendGTMEvent } from "@next/third-parties/google";

/**
 * Emits a `page_view` dataLayer event on App Router soft navigations.
 *
 * Skips the initial mount because Google Tag Manager's container load
 * (`gtm.js` / All Pages) already handles the initial document view.
 */
export function GtmPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const previousUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const query = searchParams.toString();
    const url = query ? `${pathname}?${query}` : pathname;

    if (previousUrlRef.current === null) {
      previousUrlRef.current = url;
      return;
    }

    if (previousUrlRef.current === url) {
      return;
    }

    previousUrlRef.current = url;

    // Defer until the next frame so document.title reflects the new route
    // and navigation interaction work is not blocked (protects INP).
    const frameId = window.requestAnimationFrame(() => {
      sendGTMEvent({
        event: "page_view",
        page_path: url,
        page_location: window.location.href,
        page_title: document.title,
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [pathname, searchParams]);

  return null;
}
