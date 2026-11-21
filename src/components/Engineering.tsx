import { engineeringSteps } from "../data/portfolio";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";

export function Engineering() {
  return (
    <Section id="engineering">
      <SectionHeading id="engineering" title="How I build">
        A feature is not finished when the endpoint returns 200. This is the path from the requirement to the running system.
      </SectionHeading>
      <ol className="mt-10 grid gap-0 md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
        {engineeringSteps.map((step, index) => (
          <li key={step.title} className="min-w-0 border-t border-line py-5 md:pt-6">
            <p className="text-[0.72rem] font-semibold tracking-[0.14em] text-accent">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-serif text-xl font-medium text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            {index < engineeringSteps.length - 1 ? (
              <p className="mt-3 text-accent md:hidden" aria-hidden="true">
                ↓
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}
