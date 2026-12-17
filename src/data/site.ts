export const site = {
  /**
   * Public URL of the deployed portfolio, without a trailing slash, for
   * example "https://kamalennam.dev". Leave empty until the domain is known.
   * When set, the build emits canonical/Open Graph URLs, sitemap.xml, and the
   * Sitemap line in robots.txt. It can also be provided as SITE_URL at build time.
   */
  url: "",
  title: "Kamal Ennam | Backend & Full-Stack Software Engineer",
  description:
    "Software Engineer specializing in Python, FastAPI, React, PostgreSQL, MongoDB, and SaaS application development. Based in India and open to global remote opportunities.",
  locale: "en_IN",
  /** Social preview image, relative to /public. Used only when site.url is set. */
  ogImage: "/og-image.png",
  ogImageAlt: "Kamal Ennam, Backend & Full-Stack Software Engineer",
} as const;
