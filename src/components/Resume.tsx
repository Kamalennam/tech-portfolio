import { profile } from "../data/portfolio";
import { ButtonLink } from "./ButtonLink";
import { Section } from "./Section";

export function Resume() {
  return (
    <Section id="resume">
      <div className="flex flex-col gap-6 border border-line bg-surface px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-8">
        <div className="min-w-0 max-w-xl">
          <h2
            id="resume-heading"
            className="font-serif text-[1.75rem] font-medium leading-tight tracking-[-0.02em] text-ink sm:text-4xl"
          >
            Resume
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            View my experience, technical skills, and selected projects.
          </p>
        </div>
        <ButtonLink
          href={profile.resumePath}
          download={profile.resumeFileName}
          className="w-full shrink-0 sm:w-auto"
        >
          Download Resume
        </ButtonLink>
      </div>
    </Section>
  );
}
