import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { BulletList } from "../components/BulletList";
import { Container } from "../components/Container";
import { TagList } from "../components/TagList";
import { getProject, site } from "../data/portfolio";
import { usePageMeta } from "../lib/usePageMeta";
import { NotFound } from "./NotFound";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-8 sm:py-10">
      <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  usePageMeta(
    project ? `${project.name} | Kamal Ennam` : "Page not found | Kamal Ennam",
    project?.summary ?? site.description,
  );

  if (!project) return <NotFound />;

  return (
    <article>
      <header className="border-b border-line">
        <Container className="py-10 sm:py-14">
          <div className="max-w-3xl">
            <Link
              to="/#projects"
              className="inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink"
            >
              <span aria-hidden="true" className="mr-1.5">
                ←
              </span>
              Selected projects
            </Link>
            <p className="mt-6 text-[0.72rem] font-semibold tracking-[0.16em] text-accent uppercase">
              {project.status}
              <span className="px-2 text-line-strong" aria-hidden="true">
                ·
              </span>
              <span className="text-muted">{project.context}</span>
            </p>
            <h1 className="mt-3 font-serif text-[2rem] leading-tight font-medium tracking-[-0.025em] text-balance text-ink sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-3 text-lg text-muted">{project.subtitle}</p>
            <p className="mt-5 text-base leading-relaxed text-ink sm:text-[1.0625rem]">{project.summary}</p>
          </div>
        </Container>
      </header>

      <Container className="py-2 sm:py-4">
        <div className="max-w-3xl">
        <Block title="Overview">
          <p className="text-base leading-relaxed text-ink">{project.overview}</p>
        </Block>

        <div className="grid gap-8 border-t border-line py-8 sm:grid-cols-2 sm:py-10">
          <section>
            <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">Problem</h2>
            <p className="mt-4 text-base leading-relaxed text-ink">{project.problem}</p>
          </section>
          <section>
            <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">Solution</h2>
            <p className="mt-4 text-base leading-relaxed text-ink">{project.solution}</p>
          </section>
        </div>

        <Block title="Key features">
          <BulletList items={project.features} />
        </Block>

        <Block title="Architecture">
          <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-relaxed marker:font-medium marker:text-accent">
            {project.architecture.map((step) => (
              <li key={step} className="pl-1">
                {step}
              </li>
            ))}
          </ol>
        </Block>

        <Block title="Technologies">
          <TagList tags={project.technologies} />
        </Block>

        <Block title="Engineering decisions">
          <BulletList items={project.decisions} />
        </Block>

        <Block title="Challenges">
          <BulletList items={project.challenges} />
        </Block>

        <Block title="Outcome">
          <BulletList items={project.outcome} />
        </Block>

        <section className="border-t border-line py-8 sm:py-10">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">Links</h2>
          {project.sourceNote ? (
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{project.sourceNote}</p>
          ) : null}
          <ul className="mt-4 flex flex-col gap-2">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  {link.label}
                  <span aria-hidden="true" className="ml-1.5">
                    →
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        </div>
      </Container>
    </article>
  );
}
