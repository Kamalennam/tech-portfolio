import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Engineering } from "../components/Engineering";
import { Experience } from "../components/Experience";
import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { Resume } from "../components/Resume";
import { Skills } from "../components/Skills";
import { site } from "../data/portfolio";
import { scrollToSection } from "../lib/dom";
import { usePageMeta } from "../lib/usePageMeta";

export function Home() {
  const { hash } = useLocation();
  usePageMeta(site.title, site.description);

  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const frame = window.requestAnimationFrame(() => scrollToSection(id));
    return () => window.cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Engineering />
      <Resume />
      <Contact />
    </>
  );
}
