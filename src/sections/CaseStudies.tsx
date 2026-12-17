import { Link } from "react-router-dom";
import { Section } from "../components/Section";
import { SectionHeading } from "../components/SectionHeading";
import { TagList } from "../components/TagList";
import { visibleCaseStudies, type CaseStudyItem } from "../lib/content";

function Arrow() {
  return (
    <span aria-hidden="true" className="ml-1.5">
      →
    </span>
  );
}

function CaseStudyLink({ study }: { study: CaseStudyItem }) {
  const className =
    "mt-auto inline-flex min-h-11 items-center pt-4 text-sm font-semibold text-accent hover:text-accent-hover";
  if (study.external) {
    return (
      <a href={study.href} target="_blank" rel="noopener noreferrer" className={className}>
        Read the case study
        <Arrow />
        <span className="sr-only">: {study.title} (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link to={study.href} className={className}>
      See the project write-up
      <Arrow />
      <span className="sr-only">: {study.title}</span>
    </Link>
  );
}

export function CaseStudies() {
  if (visibleCaseStudies.length === 0) return null;

  return (
    <Section id="case-studies">
      <SectionHeading id="case-studies" title="Engineering case studies">
        The problems that shaped the architecture, and the decisions made in response.
      </SectionHeading>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3 md:gap-5">
        {visibleCaseStudies.map((study) => (
          <li key={study.id} className="min-w-0">
            <article className="card-hover flex h-full flex-col p-5 sm:p-6">
              <h3 className="font-serif text-xl leading-snug font-medium text-ink">{study.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{study.summary}</p>
              {study.challenge ? (
                <div className="mt-4">
                  <h4 className="text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase">
                    Challenge
                  </h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink">{study.challenge}</p>
                </div>
              ) : null}
              {study.approach ? (
                <div className="mt-4">
                  <h4 className="text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase">
                    Approach
                  </h4>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink">{study.approach}</p>
                </div>
              ) : null}
              {study.tags?.length ? (
                <div className="mt-5">
                  <TagList tags={study.tags} />
                </div>
              ) : null}
              <CaseStudyLink study={study} />
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
