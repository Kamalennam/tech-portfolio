import { profile, resume } from "../data";
import { ButtonLink } from "../components/ButtonLink";
import { Section } from "../components/Section";
import { email, phone, phoneHref, resumeHref } from "../lib/content";

const contactItems = [
  email ? { label: "Email", value: email, href: `mailto:${email}` } : null,
  phone ? { label: "Phone", value: phone, href: phoneHref } : null,
].filter((item): item is { label: string; value: string; href: string } => item !== null);

export function Contact() {
  return (
    <Section id="contact">
      <h2
        id="contact-heading"
        className="max-w-2xl font-serif text-[1.85rem] leading-tight font-medium tracking-[-0.025em] text-balance text-ink sm:text-4xl lg:text-5xl"
      >
        Let's build something meaningful.
      </h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
        {profile.availability} I would like to hear about backend, full-stack, and SaaS engineering roles.
      </p>

      {contactItems.length > 0 ? (
        <ul className="mt-8 max-w-2xl divide-y divide-line border-y border-line">
          {contactItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="flex min-h-16 items-center justify-between gap-4 py-3 hover:text-accent"
              >
                <span className="min-w-0">
                  <span className="block text-[0.72rem] font-semibold tracking-[0.14em] text-muted uppercase">
                    {item.label}
                  </span>
                  <span className="mt-1 block text-[15px] break-words text-ink sm:text-base">{item.value}</span>
                </span>
                <span aria-hidden="true" className="shrink-0 text-accent">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}

      {resumeHref ? (
        <div className="mt-8">
          <ButtonLink href={resumeHref} download={resume.fileName} variant="secondary" className="w-full sm:w-auto">
            Download Resume
          </ButtonLink>
        </div>
      ) : null}
    </Section>
  );
}
