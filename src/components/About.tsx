import { about } from "../data/portfolio";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <Section id="about">
      <SectionHeading id="about" title="About" />
      <div className="mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-ink sm:text-[1.0625rem]">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <p className="mt-8 max-w-3xl border-t border-line pt-6 text-sm leading-relaxed text-muted sm:text-[15px]">
        <span className="font-medium text-ink">{about.education.degree}</span>
        {" · "}
        {about.education.school}
        {" · "}
        {about.education.years}
      </p>
    </Section>
  );
}
