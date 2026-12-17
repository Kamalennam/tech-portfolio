/**
 * Shared content types.
 *
 * Content files in this folder are plain data. Every optional field may be
 * omitted or left as an empty string / empty array: the UI hides whatever is
 * not filled in, so nothing here can produce an empty card or a broken link.
 */

export type ProjectStatus =
  | "Production"
  | "In Development"
  | "Prototype"
  | "Completed"
  | "Planned";

export type ImageAsset = {
  /** Path under /public (for example "/screenshots/dashboard.webp") or an https URL. */
  src: string;
  /** Required for accessibility. Describe what the image shows. */
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

export type FeatureGroup = {
  title: string;
  /** Controls the label colour. Use it to separate shipped work from plans. */
  state: "live" | "implemented" | "in-development" | "planned";
  note?: string;
  items: readonly string[];
};

export type Project = {
  /** Unique id. Also the URL slug: /projects/<id>. */
  id: string;
  title: string;
  subtitle?: string;
  /** Human label, for example "Independent Commercial SaaS Product". */
  projectType: string;
  category: string;
  /** Optional. Hidden when empty. */
  role?: string;
  status: ProjectStatus;
  /** Optional clarification shown next to the status. */
  statusNote?: string;
  /** One or two sentences, used on the card and in page metadata. */
  summary: string;
  /** Longer overview used on the project page. */
  description: string;
  technologies: readonly string[];
  /** Short bullets for the card (the first three are shown). */
  highlights?: readonly string[];
  problem?: string;
  solution?: string;
  featureGroups?: readonly FeatureGroup[];
  features?: readonly string[];
  technicalContributions?: readonly string[];
  engineeringAreas?: readonly string[];
  architecture?: readonly string[];
  decisions?: readonly string[];
  engineeringChallenges?: readonly string[];
  lessonsLearned?: readonly string[];
  outcomes?: readonly string[];
  screenshots?: readonly ImageAsset[];
  architectureDiagram?: ImageAsset;
  liveUrl?: string;
  githubUrl?: string;
  /** Loom (preferred) or YouTube URL. */
  demoVideoUrl?: string;
  caseStudyUrl?: string;
  documentationUrl?: string;
  /** Shown near the links, for example to explain that the source is private. */
  sourceNote?: string;
  featured: boolean;
  /** Lower numbers appear first. */
  order: number;
  visible: boolean;
};

export type ExperienceProject = {
  name: string;
  /** Link to /projects/<projectId> when set. */
  projectId?: string;
  technologies?: readonly string[];
  contributions: readonly string[];
};

export type ExperienceEntry = {
  id: string;
  company: string;
  title: string;
  /** For example "Full-time" or "Contract". Left empty until confirmed. */
  employmentType?: string;
  /** Format: YYYY-MM */
  startDate: string;
  /** Format: YYYY-MM. Omit for a current role. */
  endDate?: string;
  location?: string;
  summary?: string;
  responsibilities?: readonly string[];
  contributions?: readonly string[];
  technologies?: readonly string[];
  achievements?: readonly string[];
  projects?: readonly ExperienceProject[];
  visible: boolean;
};

export type CaseStudy = {
  id: string;
  title: string;
  summary: string;
  challenge?: string;
  approach?: string;
  tags?: readonly string[];
  /** Internal link target: /projects/<projectId>. */
  projectId?: string;
  /** External write-up. Takes priority over projectId when set. */
  url?: string;
  visible: boolean;
  order: number;
};

export type Article = {
  id: string;
  title: string;
  summary: string;
  url: string;
  /** Format: YYYY-MM-DD */
  publishedAt?: string;
  platform?: string;
  tags?: readonly string[];
  visible: boolean;
};

export type VideoKind = "introduction" | "product-demo" | "architecture";

export type VideoItem = {
  id: string;
  kind: VideoKind;
  title: string;
  description?: string;
  /** Loom (preferred) or YouTube URL. Entries with no URL are not rendered. */
  url: string;
  projectId?: string;
  visible: boolean;
};

export type SkillGroup = {
  id: string;
  title: string;
  items: readonly string[];
};
