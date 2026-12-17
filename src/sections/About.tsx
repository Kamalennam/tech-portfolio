import { profile } from "../data";
import { Section } from "../components/Section";
import { SectionHeading } from "../components/SectionHeading";

export function About() {
  const { education } = profile;

  return (
    <Section id="about">
      <SectionHeading id="about" title="About" />
      <p className="mt-6 max-w-3xl font-serif text-xl leading-snug text-balance text-ink sm:text-2xl">
        {profile.headline}
      </p>
      <div className="mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-ink sm:text-[1.0625rem]">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {education.degree ? (
        <p className="mt-8 max-w-3xl border-t border-line pt-6 text-sm leading-relaxed text-muted sm:text-[15px]">
          <span className="font-medium text-ink">{education.degree}</span>
          {education.school ? ` · ${education.school}` : ""}
          {education.years ? ` · ${education.years}` : ""}
        </p>
      ) : null}
    </Section>
  );
}
