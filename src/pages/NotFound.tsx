import { Link } from "react-router-dom";
import { Container } from "../components/Container";
import { usePageMeta } from "../lib/usePageMeta";

export function NotFound() {
  usePageMeta(
    "Page not found | Kamal Ennam",
    "The page you requested is not part of this site.",
  );

  return (
    <Container className="py-20 sm:py-28">
      <h1 className="font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl">
        This page does not exist.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
        The address may be out of date. The work is still on the home page.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:text-accent-hover"
      >
        Back to home
        <span aria-hidden="true" className="ml-1.5">
          →
        </span>
      </Link>
    </Container>
  );
}
