import { Link } from "react-router-dom";
import { experience } from "../data/portfolio";
import { BulletList } from "./BulletList";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { TagList } from "./TagList";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading id="experience" title="Experience">
        {experience.summary}
      </SectionHeading>

      <article className="relative mt-10 border-l border-line pl-5 sm:pl-8">
        <span
          className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-accent bg-paper"
          aria-hidden="true"
        />
        <p className="text-sm font-semibold text-accent">
          <time dateTime={experience.startDateTime}>{experience.start}</time>
          {` – ${experience.endLabel}`}
        </p>
        <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink sm:text-[1.75rem]">
          {experience.role}
        </h3>
        <p className="mt-1 text-[15px] text-muted">
          {experience.company}
          <span aria-hidden="true"> · </span>
          {experience.location}
        </p>

        <div className="mt-8 space-y-10">
          {experience.projects.map((project) => (
            <div key={project.slug}>
              <h4 className="font-serif text-xl font-medium text-ink">{project.name}</h4>
              <div className="mt-3">
                <TagList tags={project.technologies} />
              </div>
              <BulletList items={project.bullets} className="mt-4 text-ink" />
              <Link
                to={`/projects/${project.slug}`}
                className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:text-accent-hover"
              >
                View project
                <span aria-hidden="true" className="ml-1.5">
                  →
                </span>
              </Link>
            </div>
          ))}
        </div>
      </article>
    </Section>
  );
}
