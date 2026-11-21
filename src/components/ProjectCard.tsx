import { Link } from "react-router-dom";
import type { Project } from "../data/portfolio";
import { BulletList } from "./BulletList";
import { TagList } from "./TagList";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card-hover flex h-full min-w-0 flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase">
          {project.status}
        </p>
        <p className="text-[0.72rem] tracking-[0.08em] text-muted uppercase">{project.context}</p>
      </div>
      <h3 className="mt-3 font-serif text-[1.65rem] leading-tight font-medium tracking-tight text-ink">
        {project.name}
      </h3>
      <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
      <p className="mt-4 text-[15px] leading-relaxed text-ink">{project.summary}</p>
      <div className="mt-4">
        <TagList tags={project.cardTags} />
      </div>
      <BulletList items={project.highlights} className="mt-5" />
      <Link
        to={`/projects/${project.slug}`}
        className="mt-auto inline-flex min-h-11 items-center pt-4 text-sm font-semibold text-accent hover:text-accent-hover"
      >
        View project
        <span aria-hidden="true" className="ml-1.5">
          →
        </span>
      </Link>
    </article>
  );
}
