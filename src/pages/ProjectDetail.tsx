import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { BulletList } from "../components/BulletList";
import { Container } from "../components/Container";
import { DiagramFigure, ScreenshotGallery } from "../components/ScreenshotGallery";
import { StatusBadge } from "../components/StatusBadge";
import { TagList } from "../components/TagList";
import { VideoEmbed } from "../components/VideoEmbed";
import { profile, site, type FeatureGroup } from "../data";
import { getProject, getProjectLinks, parseVideoUrl, cleanUrl } from "../lib/content";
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

const stateLabel: Record<FeatureGroup["state"], string> = {
  live: "Live",
  implemented: "Implemented",
  "in-development": "In development",
  planned: "Planned",
};

const stateStyle: Record<FeatureGroup["state"], string> = {
  live: "border-emerald-500 text-ink",
  implemented: "border-sky-500 text-ink",
  "in-development": "border-amber-500 text-ink",
  planned: "border-line-strong text-muted",
};

function hasItems(list?: readonly unknown[]): list is readonly string[] {
  return Array.isArray(list) && list.length > 0;
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  usePageMeta(
    project ? `${project.title} | ${profile.name}` : `Page not found | ${profile.name}`,
    project?.summary ?? site.description,
  );

  if (!project) return <NotFound />;

  const links = getProjectLinks(project);
  const demoUrl = cleanUrl(project.demoVideoUrl);
  const meta = [project.projectType, project.role].filter(Boolean);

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
              All projects
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
              <StatusBadge status={project.status} />
              <p className="text-[0.72rem] tracking-[0.08em] text-muted uppercase">{project.category}</p>
            </div>
            <h1 className="mt-4 font-serif text-[2rem] leading-tight font-medium tracking-[-0.025em] text-balance text-ink sm:text-5xl">
              {project.title}
            </h1>
            {project.subtitle ? <p className="mt-3 text-lg text-muted">{project.subtitle}</p> : null}
            {project.statusNote ? <p className="mt-2 text-[15px] text-ink">{project.statusNote}</p> : null}
            <p className="mt-5 text-base leading-relaxed text-ink sm:text-[1.0625rem]">{project.summary}</p>

            {meta.length > 0 ? (
              <dl className="mt-6 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
                <dt className="font-semibold text-ink">Type</dt>
                <dd className="text-muted">{project.projectType}</dd>
                {project.role ? (
                  <>
                    <dt className="font-semibold text-ink">Role</dt>
                    <dd className="text-muted">{project.role}</dd>
                  </>
                ) : null}
              </dl>
            ) : null}

            {links.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
                {links.map((link) => (
                  <li key={link.key}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:text-accent-hover"
                    >
                      {link.label}
                      <span aria-hidden="true" className="ml-1.5">
                        ↗
                      </span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </Container>
      </header>

      <Container className="py-2 sm:py-4">
        <div className="max-w-3xl">
          {demoUrl ? (
            <section className="border-b border-line py-8 sm:py-10">
              <VideoEmbed
                headingLevel={2}
                video={{
                  id: `${project.id}-demo`,
                  kind: "product-demo",
                  title: `${project.title} walkthrough`,
                  url: demoUrl,
                  embed: parseVideoUrl(demoUrl),
                }}
              />
            </section>
          ) : null}

          <Block title="Overview">
            <p className="text-base leading-relaxed text-ink">{project.description}</p>
          </Block>

          {project.problem || project.solution ? (
            <div className="grid gap-8 border-t border-line py-8 sm:grid-cols-2 sm:py-10">
              {project.problem ? (
                <section>
                  <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">Problem</h2>
                  <p className="mt-4 text-base leading-relaxed text-ink">{project.problem}</p>
                </section>
              ) : null}
              {project.solution ? (
                <section>
                  <h2 className="font-serif text-2xl font-medium tracking-tight text-ink">Solution</h2>
                  <p className="mt-4 text-base leading-relaxed text-ink">{project.solution}</p>
                </section>
              ) : null}
            </div>
          ) : null}

          {project.featureGroups?.filter((group) => group.items.length > 0).map((group) => (
            <Block key={group.title} title={group.title}>
              <p
                className={`mb-4 inline-block border-l-4 py-0.5 pl-3 text-sm font-semibold ${stateStyle[group.state]}`}
              >
                {stateLabel[group.state]}
                {group.note ? <span className="font-normal text-muted">{` · ${group.note}`}</span> : null}
              </p>
              <BulletList items={group.items} />
            </Block>
          ))}

          {hasItems(project.features) ? (
            <Block title="Key features">
              <BulletList items={project.features} />
            </Block>
          ) : null}

          {hasItems(project.technicalContributions) ? (
            <Block title="Technical contributions">
              <BulletList items={project.technicalContributions} />
            </Block>
          ) : null}

          {hasItems(project.engineeringAreas) ? (
            <Block title="Engineering areas">
              <BulletList items={project.engineeringAreas} />
            </Block>
          ) : null}

          {hasItems(project.architecture) || project.architectureDiagram ? (
            <Block title="Architecture">
              {project.architectureDiagram ? (
                <div className="mb-6">
                  <DiagramFigure image={project.architectureDiagram} />
                </div>
              ) : null}
              {hasItems(project.architecture) ? (
                <ol className="list-decimal space-y-2 pl-5 text-[15px] leading-relaxed marker:font-medium marker:text-accent">
                  {project.architecture.map((step) => (
                    <li key={step} className="pl-1">
                      {step}
                    </li>
                  ))}
                </ol>
              ) : null}
            </Block>
          ) : null}

          {hasItems(project.technologies) ? (
            <Block title="Technologies">
              <TagList tags={project.technologies} />
            </Block>
          ) : null}

          {hasItems(project.decisions) ? (
            <Block title="Engineering decisions">
              <BulletList items={project.decisions} />
            </Block>
          ) : null}

          {hasItems(project.engineeringChallenges) ? (
            <Block title="Engineering challenges">
              <BulletList items={project.engineeringChallenges} />
            </Block>
          ) : null}

          {hasItems(project.lessonsLearned) ? (
            <Block title="Lessons learned">
              <BulletList items={project.lessonsLearned} />
            </Block>
          ) : null}

          {hasItems(project.outcomes) ? (
            <Block title="Outcomes">
              <BulletList items={project.outcomes} />
            </Block>
          ) : null}

          {project.screenshots?.length ? (
            <Block title="Screenshots">
              <ScreenshotGallery images={project.screenshots} />
            </Block>
          ) : null}

          {project.sourceNote ? (
            <section className="border-t border-line py-8 sm:py-10">
              <p className="max-w-2xl text-[15px] leading-relaxed text-muted">{project.sourceNote}</p>
            </section>
          ) : null}
        </div>
      </Container>
    </article>
  );
}
