import { Link } from "react-router-dom";
import { BulletList } from "../components/BulletList";
import { Section } from "../components/Section";
import { SectionHeading } from "../components/SectionHeading";
import { TagList } from "../components/TagList";
import { formatMonth, getProject, visibleExperience } from "../lib/content";

export function Experience() {
  if (visibleExperience.length === 0) return null;

  return (
    <Section id="experience">
      <SectionHeading id="experience" title="Experience">
        {visibleExperience.length === 1 ? visibleExperience[0]?.summary : undefined}
      </SectionHeading>

      <ol className="mt-10 space-y-12">
        {visibleExperience.map((entry) => {
          const meta = [entry.company, entry.employmentType, entry.location].filter(Boolean).join(" · ");
          return (
            <li key={entry.id} className="relative border-l border-line pl-5 sm:pl-8">
              <span
                className="absolute top-1.5 -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-accent bg-paper"
                aria-hidden="true"
              />
              <p className="text-sm font-semibold text-accent">
                <time dateTime={entry.startDate}>{formatMonth(entry.startDate)}</time>
                {" – "}
                {entry.endDate ? (
                  <time dateTime={entry.endDate}>{formatMonth(entry.endDate)}</time>
                ) : (
                  "Present"
                )}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-ink sm:text-[1.75rem]">
                {entry.title}
              </h3>
              <p className="mt-1 text-[15px] text-muted">{meta}</p>

              {entry.responsibilities?.length ? (
                <div className="mt-6">
                  <h4 className="text-[0.72rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    Responsibilities
                  </h4>
                  <BulletList items={entry.responsibilities} className="mt-3 text-ink" />
                </div>
              ) : null}

              {entry.contributions?.length ? (
                <div className="mt-6">
                  <h4 className="text-[0.72rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    Technical contributions
                  </h4>
                  <BulletList items={entry.contributions} className="mt-3 text-ink" />
                </div>
              ) : null}

              {entry.achievements?.length ? (
                <div className="mt-6">
                  <h4 className="text-[0.72rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    Achievements
                  </h4>
                  <BulletList items={entry.achievements} className="mt-3 text-ink" />
                </div>
              ) : null}

              {entry.technologies?.length ? (
                <div className="mt-6">
                  <TagList tags={entry.technologies} />
                </div>
              ) : null}

              {entry.projects?.length ? (
                <div className="mt-8 space-y-10">
                  {entry.projects.map((project) => {
                    const linked = project.projectId && getProject(project.projectId);
                    return (
                      <div key={project.name}>
                        <h4 className="font-serif text-xl font-medium text-ink">{project.name}</h4>
                        {project.technologies?.length ? (
                          <div className="mt-3">
                            <TagList tags={project.technologies} />
                          </div>
                        ) : null}
                        <BulletList items={project.contributions} className="mt-4 text-ink" />
                        {linked ? (
                          <Link
                            to={`/projects/${linked.id}`}
                            className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:text-accent-hover"
                          >
                            View project
                            <span aria-hidden="true" className="ml-1.5">
                              →
                            </span>
                            <span className="sr-only">: {project.name}</span>
                          </Link>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
