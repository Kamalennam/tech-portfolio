import { profile, resume, socialLinks } from "../data";
import { ButtonLink } from "../components/ButtonLink";
import { Container } from "../components/Container";
import { TypewriterName } from "../components/TypewriterName";
import { cleanUrl, introductionVideo, resumeHref } from "../lib/content";

const github = cleanUrl(socialLinks.github);
const linkedin = cleanUrl(socialLinks.linkedin);

const quickLinks = [
  github ? { label: "GitHub", href: github } : null,
  linkedin ? { label: "LinkedIn", href: linkedin } : null,
  socialLinks.email ? { label: "Email", href: `mailto:${socialLinks.email}` } : null,
].filter((link): link is { label: string; href: string } => link !== null);

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="hero-enter max-w-3xl">
          <p className="text-[0.75rem] font-semibold tracking-[0.18em] text-accent uppercase">
            {profile.title}
          </p>
          <h1
            id="hero-heading"
            className="mt-3 font-serif text-[2.1rem] leading-[1.08] font-medium tracking-[-0.025em] text-balance text-ink min-[380px]:text-5xl sm:text-6xl lg:text-7xl"
          >
            <span className="sr-only">Hi, I'm {profile.name}.</span>
            <span aria-hidden="true">
              Hi, I'm <TypewriterName text={profile.name} suffix="." />
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.heroDescription}
          </p>

          <ul
            aria-label="Primary technologies"
            className="mt-5 flex max-w-2xl flex-wrap gap-x-2 gap-y-1 text-[15px] text-ink sm:text-base"
          >
            {profile.primaryStack.map((item, index) => (
              <li key={item} className="flex items-center gap-2 whitespace-nowrap">
                {item}
                {index < profile.primaryStack.length - 1 ? (
                  <span aria-hidden="true" className="text-line-strong">
                    ·
                  </span>
                ) : null}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
            <ButtonLink href="/#projects" className="w-full min-[420px]:w-auto">
              View Projects
            </ButtonLink>
            {resumeHref ? (
              <ButtonLink
                href={resumeHref}
                download={resume.fileName}
                variant="secondary"
                className="w-full min-[420px]:w-auto"
              >
                Download Resume
              </ButtonLink>
            ) : null}
            {introductionVideo ? (
              <ButtonLink href="/#videos" variant="secondary" className="w-full min-[420px]:w-auto">
                Watch My Introduction
              </ButtonLink>
            ) : null}
          </div>

          <dl className="mt-10 grid max-w-2xl gap-x-8 gap-y-3 border-t border-line pt-6 text-sm sm:grid-cols-[auto_1fr]">
            <dt className="font-semibold text-ink">Location</dt>
            <dd className="text-muted">{profile.location}</dd>
            <dt className="font-semibold text-ink">Experience</dt>
            <dd className="text-muted">{profile.experienceLabel}</dd>
            <dt className="font-semibold text-ink">Availability</dt>
            <dd className="flex items-start gap-2 text-muted">
              <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
              {profile.availability}
            </dd>
          </dl>

          {quickLinks.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm font-medium text-ink underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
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
          ) : null}
        </div>
      </Container>
    </section>
  );
}
