"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  acquisitionParameters,
  safeReferrer,
  setAnalyticsPage,
  track,
} from "../lib/analytics";

export default function SiteAnalytics({
  measurementId,
  publicPaths,
}: {
  measurementId: string;
  publicPaths: string[];
}) {
  const pathname = usePathname();
  const lastPath = useRef("");
  const lastLocation = useRef("");

  useEffect(() => {
    if (lastPath.current === pathname) return;
    const initial = !lastPath.current;
    const origin = window.location.origin;
    const location = origin + (publicPaths.includes(pathname) ? pathname : "/");
    const referrer = initial
      ? safeReferrer(document.referrer, origin, publicPaths)
      : lastLocation.current;
    lastPath.current = pathname;
    lastLocation.current = location;
    setAnalyticsPage({ page_location: location, page_referrer: referrer });
    if (!publicPaths.includes(pathname)) return;
    track(
      "page_view",
      initial ? acquisitionParameters(window.location.search) : undefined,
    );
    const model = pathname.match(/^\/products\/(d[1-5])$/)?.[1];
    if (model) track("view_product", { product_model: model.toUpperCase() });
    if (pathname === "/products") track("view_collection");
  }, [pathname, publicPaths]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href]")
          : null;
      if (!link) return;
      const target = new URL(link.href);
      if (target.protocol === "mailto:") track("click_email");
      if (target.protocol === "tel:") track("click_phone");
      if (target.hostname === "wa.me") track("click_whatsapp");
      if (target.origin !== window.location.origin) return;
      if (target.pathname === "/contact") {
        const model = target.searchParams.get("model");
        const product_model =
          model && /^d[1-5]$/.test(model) ? model.toUpperCase() : undefined;
        if (target.searchParams.get("intent") === "sample")
          track("request_sample", { product_model });
        else track("click_request_quote", { product_model });
      }
      const resource = target.pathname.match(
        /^\/resources\/([a-z-]+)\/download$/,
      )?.[1];
      if (resource && publicPaths.includes(`/resources/${resource}`))
        track("resource_downloaded", { resource, method: "text" });

      const from = lastPath.current;
      if (
        !from.startsWith("/insights/") ||
        !publicPaths.includes(from) ||
        !publicPaths.includes(target.pathname)
      )
        return;
      const path = target.pathname;
      const destination_type = path.startsWith("/products")
        ? "products"
        : path === "/materials"
          ? "materials"
          : path.startsWith("/tools/")
            ? "brief"
            : path.startsWith("/resources")
              ? "resources"
              : undefined;
      if (destination_type)
        track("insight_to_buyer_tool", { destination_type });
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [publicPaths]);

  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
    />
  );
}
