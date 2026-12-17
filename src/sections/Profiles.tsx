import { Section } from "../components/Section";
import { SectionHeading } from "../components/SectionHeading";
import { profileLinks } from "../lib/content";

export function Profiles() {
  if (profileLinks.length === 0) return null;

  return (
    <Section id="profiles">
      <SectionHeading id="profiles" title="GitHub & professional profiles">
        Source code, background, and everything else in one place.
      </SectionHeading>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profileLinks.map((link) => (
          <li key={link.id} className="min-w-0">
            <a
              href={link.href}
              target="_blank"
              rel="me noopener noreferrer"
              className="card-hover flex h-full flex-col p-5 hover:text-accent"
            >
              <span className="text-[0.72rem] font-semibold tracking-[0.14em] text-accent uppercase">
                {link.label}
              </span>
              <span className="mt-2 text-base break-words text-ink">{link.display}</span>
              <span className="mt-2 text-sm text-muted">{link.description}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
