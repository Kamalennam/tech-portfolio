import { useEffect } from "react";
import { setMeta } from "./dom";

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    twitterTitle?.setAttribute("content", title);
    twitterDescription?.setAttribute("content", description);
  }, [title, description]);
}
