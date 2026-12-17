import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { profile } from "./src/data/profile.ts";
import { projects } from "./src/data/projects.ts";
import { site } from "./src/data/site.ts";
import { skillGroups } from "./src/data/skills.ts";
import { socialLinks } from "./src/data/socialLinks.ts";

const escapeAttr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Generates SEO tags from the content files (single source of truth), plus
 * sitemap.xml and robots.txt. Absolute URLs (canonical, og:image, sitemap)
 * need the public site URL, set in src/data/site.ts or as SITE_URL at build
 * time. Until then those items are skipped rather than guessed.
 */
function seo(): Plugin {
  const siteUrl = (process.env.SITE_URL || site.url || "").trim().replace(/\/+$/, "");
  const hasSiteUrl = isHttpUrl(siteUrl);

  const sameAs = [socialLinks.github, socialLinks.linkedin, socialLinks.blog, socialLinks.loomIntroduction].filter(
    (value) => value && isHttpUrl(value),
  );
  const knowsAbout = ["Python", "FastAPI", "React", "PostgreSQL", "MongoDB", "Docker", "AWS"].filter((item) =>
    skillGroups.some((group) => group.items.some((skill) => skill.includes(item))),
  );

  const person: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.title,
    description: profile.headline,
    email: socialLinks.email ? `mailto:${socialLinks.email}` : undefined,
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
    url: hasSiteUrl ? siteUrl : undefined,
    sameAs: sameAs.length ? sameAs : undefined,
    knowsAbout,
  };

  const tags = (): string => {
    const title = escapeAttr(site.title);
    const description = escapeAttr(site.description);
    const image = hasSiteUrl ? `${siteUrl}${site.ogImage}` : "";
    const lines = [
      `<title>${title}</title>`,
      `<meta name="description" content="${description}" />`,
      `<meta name="author" content="${escapeAttr(profile.name)}" />`,
      `<meta name="robots" content="index, follow" />`,
      hasSiteUrl ? `<link rel="canonical" href="${siteUrl}/" />` : "",
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${escapeAttr(profile.name)}" />`,
      `<meta property="og:locale" content="${site.locale}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      hasSiteUrl ? `<meta property="og:url" content="${siteUrl}/" />` : "",
      image ? `<meta property="og:image" content="${image}" />` : "",
      image ? `<meta property="og:image:width" content="1200" />` : "",
      image ? `<meta property="og:image:height" content="630" />` : "",
      image ? `<meta property="og:image:alt" content="${escapeAttr(site.ogImageAlt)}" />` : "",
      `<meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}" />`,
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
      image ? `<meta name="twitter:image" content="${image}" />` : "",
      `<link rel="author" href="${escapeAttr(socialLinks.github)}" />`,
      `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, "\\u003c")}</script>`,
    ];
    return lines.filter(Boolean).join("\n    ");
  };

  return {
    name: "portfolio-seo",
    transformIndexHtml: (html) => html.replace("<!--seo-->", tags()),
    generateBundle() {
      const robots = ["User-agent: *", "Allow: /", ...(hasSiteUrl ? ["", `Sitemap: ${siteUrl}/sitemap.xml`] : [])];
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `${robots.join("\n")}\n` });

      if (!hasSiteUrl) {
        this.warn(
          "Site URL is not configured: sitemap.xml, canonical, and og:image were skipped. Set `url` in src/data/site.ts or SITE_URL at build time.",
        );
        return;
      }

      const today = new Date().toISOString().slice(0, 10);
      const paths = ["/", ...projects.filter((p) => p.visible).map((p) => `/projects/${p.id}`)];
      const urls = paths
        .map((path) => `  <url>\n    <loc>${siteUrl}${path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
        .join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seo()],
  build: {
    target: "es2022",
    cssMinify: true,
  },
});
