import { Link } from "react-router-dom";
import type { Project } from "../data";
import { getProjectLinks } from "../lib/content";
import { BulletList } from "./BulletList";
import { StatusBadge } from "./StatusBadge";
import { TagList } from "./TagList";

const MAX_TAGS = 8;

export function ProjectCard({ project }: { project: Project }) {
  const links = getProjectLinks(project).filter((link) => link.key === "liveUrl" || link.key === "githubUrl");
  const tags = project.technologies.slice(0, MAX_TAGS);
  const hidden = project.technologies.length - tags.length;
  const highlights = (project.highlights ?? []).slice(0, 3);

  return (
    <article className="card-hover relative flex h-full min-w-0 flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <StatusBadge status={project.status} />
        <p className="text-[0.72rem] tracking-[0.08em] text-muted uppercase">{project.category}</p>
      </div>
      <h4 className="mt-4 font-serif text-[1.65rem] leading-tight font-medium tracking-tight text-ink">
        <Link
          to={`/projects/${project.id}`}
          className="after:absolute after:inset-0 hover:text-accent focus-visible:outline-offset-4"
        >
          {project.title}
        </Link>
      </h4>
      <p className="mt-1 text-sm text-muted">{project.projectType}</p>
      {project.statusNote ? <p className="mt-1 text-sm text-ink">{project.statusNote}</p> : null}
      <p className="mt-4 text-[15px] leading-relaxed text-ink">{project.summary}</p>
      <div className="mt-4">
        <TagList tags={tags} label={`${project.title} technologies`} />
        {hidden > 0 ? <p className="mt-2 text-xs text-muted">+{hidden} more on the project page</p> : null}
      </div>
      {highlights.length > 0 ? <BulletList items={highlights} className="mt-5" /> : null}
      <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-5 pt-4">
        <Link
          to={`/projects/${project.id}`}
          className="inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:text-accent-hover"
        >
          View details
          <span aria-hidden="true" className="ml-1.5">
            →
          </span>
          <span className="sr-only">: {project.title}</span>
        </Link>
        {links.map((link) => (
          <a
            key={link.key}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
          >
            {link.label}
            <span className="sr-only">: {project.title} (opens in a new tab)</span>
          </a>
        ))}
      </div>
    </article>
  );
}
