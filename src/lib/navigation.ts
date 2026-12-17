import { sectionAvailability } from "./content";

export type NavItem = { id: string; label: string };

/** Primary navigation. Sections without content are left out automatically. */
export const navItems: readonly NavItem[] = [
  { id: "about", label: "About" },
  sectionAvailability.experience ? { id: "experience", label: "Experience" } : null,
  sectionAvailability.projects ? { id: "projects", label: "Projects" } : null,
  sectionAvailability.skills ? { id: "skills", label: "Skills" } : null,
  sectionAvailability.caseStudies ? { id: "case-studies", label: "Case studies" } : null,
  sectionAvailability.writing ? { id: "writing", label: "Writing" } : null,
  sectionAvailability.videos ? { id: "videos", label: "Videos" } : null,
  { id: "contact", label: "Contact" },
].filter((item): item is NavItem => item !== null);
