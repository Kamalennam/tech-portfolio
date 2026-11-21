import { profile } from "../data/portfolio";
import { ButtonLink } from "./ButtonLink";
import { Container } from "./Container";

const secondaryLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
] as const;

export function Hero() {
  return (
    <section aria-label="Introduction" className="py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="hero-enter max-w-3xl">
          <p className="text-[0.75rem] font-semibold tracking-[0.18em] text-accent uppercase">
            {profile.role}
          </p>
          <h1 className="mt-3 font-serif text-[2rem] leading-[1.08] font-medium tracking-[-0.025em] text-balance text-ink min-[380px]:text-5xl sm:text-6xl">
            {profile.name}
          </h1>
          <ul className="mt-5 flex max-w-2xl flex-wrap items-center gap-x-2 gap-y-1 text-base text-ink sm:text-lg">
            {profile.stackLine.map((item, index) => (
              <li key={item} className="flex items-center gap-2 whitespace-nowrap">
                {item}
                {index < profile.stackLine.length - 1 ? (
                  <span aria-hidden="true" className="text-line-strong">
                    ·
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.intro}
          </p>
          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
            <ButtonLink href="/#projects" className="w-full min-[420px]:w-auto">
              View Projects
            </ButtonLink>
            <ButtonLink
              href={profile.resumePath}
              download={profile.resumeFileName}
              variant="secondary"
              className="w-full min-[420px]:w-auto"
            >
              Download Resume
            </ButtonLink>
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {secondaryLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-sm font-medium text-ink underline decoration-transparent underline-offset-4 hover:text-accent hover:decoration-accent"
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "me noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                  {link.href.startsWith("http") ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">{profile.location}</p>
        </div>
      </Container>
    </section>
  );
}
