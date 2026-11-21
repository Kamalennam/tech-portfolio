import { contactLinks } from "../data/portfolio";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact">
      <h2
        id="contact-heading"
        className="max-w-xl font-serif text-[1.85rem] leading-tight font-medium tracking-[-0.025em] text-balance text-ink sm:text-4xl lg:text-5xl"
      >
        Let's build something meaningful.
      </h2>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
        Open to Software Engineering, Backend, and AI-enabled product opportunities.
      </p>
      <ul className="mt-8 max-w-2xl divide-y divide-line border-y border-line">
        {contactLinks.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="flex min-h-16 items-center justify-between gap-4 py-3 hover:text-accent"
              {...(link.external
                ? { target: "_blank", rel: "me noopener noreferrer" }
                : {})}
            >
              <span className="min-w-0">
                <span className="block text-[0.72rem] font-semibold tracking-[0.14em] text-muted uppercase">
                  {link.label}
                </span>
                <span className="mt-1 block text-[15px] break-words text-ink sm:text-base">{link.value}</span>
              </span>
              <span aria-hidden="true" className="shrink-0 text-accent">
                →
              </span>
              {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
