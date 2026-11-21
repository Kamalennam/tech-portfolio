import { footerLinks, profile } from "../data/portfolio";
import { Container } from "./Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-5 py-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-ink">© {year} {profile.name}</p>
          <p className="mt-1 text-sm text-muted">{profile.footerNote}</p>
        </div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {footerLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="inline-flex min-h-11 items-center text-sm font-medium text-ink hover:text-accent"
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
      </Container>
    </footer>
  );
}
