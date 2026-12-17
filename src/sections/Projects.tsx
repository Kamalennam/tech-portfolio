import { Link } from "react-router-dom";
import { ProjectCard } from "../components/ProjectCard";
import { Section } from "../components/Section";
import { SectionHeading } from "../components/SectionHeading";
import { StatusBadge } from "../components/StatusBadge";
import { featuredProjects, otherProjects } from "../lib/content";

const productionFeatured = featuredProjects.filter((project) => project.status === "Production");
const buildingFeatured = featuredProjects.filter((project) => project.status !== "Production");

function ProjectGroup({
  id,
  title,
  note,
  projects,
}: {
  id: string;
  title: string;
  note: string;
  projects: typeof featuredProjects;
}) {
  if (projects.length === 0) return null;

  return (
    <div role="group" aria-labelledby={id}>
      <h3 id={id} className="font-serif text-xl font-medium text-ink">
        {title}
      </h3>
      <p className="mt-1 text-sm text-muted">{note}</p>
      <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-5">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  if (featuredProjects.length === 0 && otherProjects.length === 0) return null;

  return (
    <Section id="projects">
      <SectionHeading id="projects" title="Featured projects">
        Commercial products, professional work, and independent builds. Each project is labelled with its
        real status, so shipped work is never mixed up with prototypes or plans.
      </SectionHeading>

      <div className="mt-10 space-y-12">
        <ProjectGroup
          id="projects-production"
          title="Production"
          note="Shipped and in use."
          projects={productionFeatured}
        />
        <ProjectGroup
          id="projects-in-progress"
          title="In development and prototypes"
          note="Not production products. Each one states what is built and what is still planned."
          projects={buildingFeatured}
        />
      </div>

      {otherProjects.length > 0 ? (
        <div className="mt-14">
          <h3 className="font-serif text-xl font-medium text-ink">Additional work</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {otherProjects.map((project) => (
              <li key={project.id}>
                <Link
                  to={`/projects/${project.id}`}
                  className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                >
                  <span className="min-w-0">
                    <span className="block font-medium text-ink group-hover:text-accent">{project.title}</span>
                    <span className="mt-0.5 block text-sm text-muted">{project.summary}</span>
                  </span>
                  <span className="shrink-0">
                    <StatusBadge status={project.status} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
