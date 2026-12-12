"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

/** GoatCounter site — dashboard: https://negasihaile.goatcounter.com/ */
const GOATCOUNTER_URL = "https://negasihaile.goatcounter.com";

type GoatCounter = {
  no_onload?: boolean;
  count?: (vars: { path: string }) => void;
};

declare global {
  interface Window {
    goatcounter?: GoatCounter;
  }
}

/**
 * Counts a pageview on every route change (the site navigates client-side,
 * so GoatCounter's default "count on page load" would only see the first page)
 * and shows an eye icon linking to the stats dashboard.
 */
const VisitorCounter = () => {
  const pathname = usePathname();
  const lastCounted = useRef<string | null>(null);

  const countPageview = useCallback(() => {
    const gc = window.goatcounter;
    if (!gc?.count || lastCounted.current === pathname) return;
    lastCounted.current = pathname;
    gc.count({ path: pathname });
  }, [pathname]);

  // Count on route change once the script has loaded; the Script onLoad
  // below covers the first page.
  useEffect(countPageview, [countPageview]);

  return (
    <>
      {/* no_onload: pageviews are sent from countPageview instead. */}
      <Script
        src="https://gc.zgo.at/count.js"
        data-goatcounter={`${GOATCOUNTER_URL}/count`}
        data-goatcounter-settings='{"no_onload": true}'
        strategy="afterInteractive"
        onLoad={countPageview}
      />
      <a
        href={GOATCOUNTER_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Visitor statistics"
        aria-label="Visitor statistics"
        className="flex items-center rounded-full p-2 border border-transparent hover:border-gray-500/70"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </a>
    </>
  );
};

export default VisitorCounter;
