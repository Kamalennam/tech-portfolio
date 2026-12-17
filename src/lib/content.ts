import {
  articles,
  caseStudies,
  experience,
  projects,
  resume,
  socialLinks,
  videos,
  type Article,
  type CaseStudy,
  type ExperienceEntry,
  type Project,
  type VideoKind,
} from "../data";

/* ---------- URL helpers ---------- */

/** Returns the URL if it is a well-formed http(s) URL, otherwise undefined. */
export function cleanUrl(value?: string): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" || url.protocol === "http:" ? trimmed : undefined;
  } catch {
    return undefined;
  }
}

/** "https://github.com/Kamalennam/" -> "github.com/Kamalennam" */
export function displayUrl(href: string): string {
  return href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export type VideoEmbedInfo = {
  provider: "loom" | "youtube";
  embedUrl: string;
};

export function parseVideoUrl(value?: string): VideoEmbedInfo | undefined {
  const href = cleanUrl(value);
  if (!href) return undefined;
  const url = new URL(href);
  const host = url.hostname.replace(/^www\./, "");

  if (host === "loom.com") {
    const match = url.pathname.match(/^\/(?:share|embed)\/([A-Za-z0-9]+)/);
    if (match) return { provider: "loom", embedUrl: `https://www.loom.com/embed/${match[1]}` };
  }

  if (host === "youtu.be") {
    const id = url.pathname.slice(1).split("/")[0];
    if (id) return { provider: "youtube", embedUrl: `https://www.youtube-nocookie.com/embed/${id}` };
  }

  if (host === "youtube.com" || host === "youtube-nocookie.com") {
    const id = url.searchParams.get("v") ?? url.pathname.match(/^\/embed\/([\w-]+)/)?.[1];
    if (id) return { provider: "youtube", embedUrl: `https://www.youtube-nocookie.com/embed/${id}` };
  }

  return undefined;
}

/* ---------- Dates ---------- */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2023-12" -> "Dec 2023". Returns "" for malformed input. */
export function formatMonth(value?: string): string {
  const match = value?.match(/^(\d{4})-(\d{2})$/);
  if (!match) return "";
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${month} ${match[1]}` : "";
}

export function formatPeriod(entry: Pick<ExperienceEntry, "startDate" | "endDate">): string {
  const start = formatMonth(entry.startDate);
  const end = entry.endDate ? formatMonth(entry.endDate) : "Present";
  return [start, end].filter(Boolean).join(" – ");
}

export function formatDate(value?: string): string {
  const match = value?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return "";
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${month} ${Number(match[3])}, ${match[1]}` : "";
}

/* ---------- Projects ---------- */

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;

export const visibleProjects: readonly Project[] = projects.filter((p) => p.visible).sort(byOrder);
export const featuredProjects = visibleProjects.filter((p) => p.featured);
export const otherProjects = visibleProjects.filter((p) => !p.featured);

export function getProject(id: string | undefined): Project | undefined {
  if (!id) return undefined;
  return visibleProjects.find((project) => project.id === id);
}

export type ProjectLinkItem = {
  key: "liveUrl" | "githubUrl" | "caseStudyUrl" | "documentationUrl";
  label: string;
  href: string;
};

/** Only links that are set and valid. Video is rendered separately as an embed. */
export function getProjectLinks(project: Project): ProjectLinkItem[] {
  const candidates: [ProjectLinkItem["key"], string, string | undefined][] = [
    ["liveUrl", "Live website", project.liveUrl],
    ["githubUrl", "Source code", project.githubUrl],
    ["caseStudyUrl", "Case study", project.caseStudyUrl],
    ["documentationUrl", "Documentation", project.documentationUrl],
  ];
  return candidates.flatMap(([key, label, value]) => {
    const href = cleanUrl(value);
    return href ? [{ key, label, href }] : [];
  });
}

/* ---------- Experience, case studies, articles ---------- */

export const visibleExperience: readonly ExperienceEntry[] = experience
  .filter((entry) => entry.visible)
  .sort((a, b) => b.startDate.localeCompare(a.startDate));

export type CaseStudyItem = CaseStudy & { href: string; external: boolean };

export const visibleCaseStudies: readonly CaseStudyItem[] = caseStudies
  .filter((study) => study.visible)
  .sort(byOrder)
  .flatMap((study): CaseStudyItem[] => {
    const external = cleanUrl(study.url);
    if (external) return [{ ...study, href: external, external: true }];
    if (study.projectId && getProject(study.projectId)) {
      return [{ ...study, href: `/projects/${study.projectId}`, external: false }];
    }
    return [];
  });

export const visibleArticles: readonly Article[] = articles
  .filter((article) => article.visible && cleanUrl(article.url))
  .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));

/* ---------- Videos ---------- */

export type VideoEntry = {
  id: string;
  kind: VideoKind;
  title: string;
  description?: string;
  url: string;
  embed?: VideoEmbedInfo;
  projectId?: string;
};

function buildVideos(): VideoEntry[] {
  const entries: VideoEntry[] = [];
  const seen = new Set<string>();

  const add = (entry: Omit<VideoEntry, "embed" | "url"> & { url?: string }) => {
    const url = cleanUrl(entry.url);
    if (!url || seen.has(url)) return;
    seen.add(url);
    entries.push({ ...entry, url, embed: parseVideoUrl(url) });
  };

  for (const video of videos) {
    if (video.visible) add(video);
  }
  for (const project of visibleProjects) {
    add({
      id: `${project.id}-demo`,
      kind: "product-demo",
      title: `${project.title} walkthrough`,
      url: project.demoVideoUrl,
      projectId: project.id,
    });
  }
  return entries;
}

export const allVideos: readonly VideoEntry[] = buildVideos();
export const introductionVideo = allVideos.find((video) => video.kind === "introduction");

/* ---------- Contact and profiles ---------- */

export const email = socialLinks.email.trim();
export const phone = socialLinks.phone.trim();
export const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "";
export const resumeHref = resume.path.trim();

export type ProfileLink = {
  id: string;
  label: string;
  href: string;
  display: string;
  description: string;
};

export const profileLinks: readonly ProfileLink[] = (
  [
    ["github", "GitHub", socialLinks.github, "Source code and engineering projects."],
    ["linkedin", "LinkedIn", socialLinks.linkedin, "Professional background and experience."],
    ["loom", "Loom", socialLinks.loomIntroduction, "Video introduction."],
    ["blog", "Technical blog", socialLinks.blog, "Technical writing."],
    ["portfolio", "Portfolio", socialLinks.portfolio, "Personal portfolio website."],
  ] as const
).flatMap(([id, label, value, description]) => {
  const href = cleanUrl(value);
  return href ? [{ id, label, href, display: displayUrl(href), description }] : [];
});

/** Section ids that have content and should appear in navigation. */
export const sectionAvailability = {
  experience: visibleExperience.length > 0,
  projects: visibleProjects.length > 0,
  skills: true,
  caseStudies: visibleCaseStudies.length > 0,
  writing: visibleArticles.length > 0,
  videos: allVideos.length > 0,
  profiles: profileLinks.length > 0,
} as const;
