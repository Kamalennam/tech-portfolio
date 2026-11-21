import { Component, lazy, Suspense, useEffect, type ReactNode } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import { Container } from "./components/Container";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";

const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));

type BoundaryState = { failed: boolean };

class RouteErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <Container className="py-20 sm:py-28">
          <h1 className="font-serif text-3xl font-medium text-ink">This page could not be loaded.</h1>
          <p className="mt-3 text-muted">Refresh the page and try again.</p>
          <Link
            to="/"
            className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-accent"
          >
            Back to home
          </Link>
        </Container>
      );
    }

    return this.props.children;
  }
}

function ScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>
      <ScrollReset />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <RouteErrorBoundary>
          <Suspense
            fallback={
              <Container className="py-20">
                <p className="text-muted" role="status">
                  Loading project…
                </p>
              </Container>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
      </main>
      <Footer />
    </div>
  );
}
