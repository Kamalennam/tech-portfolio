import { projects } from "../data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading id="projects" title="Selected projects">
        Systems from work and from my own projects. Each write-up stays with what was actually built.
      </SectionHeading>
      <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
