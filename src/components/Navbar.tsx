import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { profile, resume } from "../data";
import { prefersReducedMotion, scrollToSection } from "../lib/dom";
import { resumeHref } from "../lib/content";
import { navItems } from "../lib/navigation";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActive("");
      return;
    }

    const elements = navItems
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 },
    );

    for (const element of elements) observer.observe(element);
    return () => observer.disconnect();
  }, [location.pathname]);

  const onSectionClick = (id: string) => {
    setOpen(false);
    if (location.pathname === "/") {
      window.requestAnimationFrame(() => scrollToSection(id));
    }
  };

  const linkClass = (id: string, size: "text-sm" | "text-base") =>
    `inline-flex min-h-11 items-center ${size} font-medium transition-colors ${
      active === id ? "text-ink" : "text-muted hover:text-ink"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-paper transition-colors ${
        scrolled ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:h-16 sm:px-8 2xl:max-w-7xl">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center text-sm font-semibold tracking-[0.18em] text-ink"
          aria-label={`${profile.name}, home`}
          onClick={() => {
            setOpen(false);
            if (location.pathname === "/" && location.hash === "") {
              window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
            }
          }}
        >
          {profile.brand}
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/#${item.id}`}
                    className={`${linkClass(item.id, "text-sm")} px-2.5 xl:px-3`}
                    aria-current={active === item.id ? "location" : undefined}
                    onClick={() => onSectionClick(item.id)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {resumeHref ? (
            <a
              href={resumeHref}
              download={resume.fileName}
              type="application/pdf"
              className="ml-2 hidden min-h-11 items-center border border-line-strong px-3 text-sm font-semibold text-ink transition-colors hover:border-accent lg:inline-flex"
            >
              Resume
            </a>
          ) : null}

          <ThemeToggle />

          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-ink lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id={menuId}
        className={`grid lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} transition-[grid-template-rows] duration-300 ease-out`}
        inert={open ? undefined : true}
        aria-hidden={open ? undefined : true}
      >
        <div className="min-h-0 overflow-hidden">
          <nav aria-label="Mobile" className="border-t border-line">
            <ul className="mx-auto w-full max-w-6xl px-3 py-2 sm:px-6">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/#${item.id}`}
                    className={`${linkClass(item.id, "text-base")} w-full px-2`}
                    aria-current={active === item.id ? "location" : undefined}
                    onClick={() => onSectionClick(item.id)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              {resumeHref ? (
                <li>
                  <a
                    href={resumeHref}
                    download={resume.fileName}
                    type="application/pdf"
                    className="inline-flex min-h-11 w-full items-center px-2 text-base font-semibold text-accent"
                  >
                    Download resume
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
