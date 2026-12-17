import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { setMeta } from "./dom";

export function usePageMeta(title: string, description: string) {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);

    // The canonical link is injected at build time, and only when the site URL
    // is configured. Without it there is nothing to keep in sync.
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      const url = `${new URL(canonical.href).origin}${pathname}`;
      canonical.setAttribute("href", url);
      setMeta("property", "og:url", url);
    }
  }, [title, description, pathname]);
}
