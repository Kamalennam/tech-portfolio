import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "../data";
import { scrollToSection } from "../lib/dom";
import { usePageMeta } from "../lib/usePageMeta";
import { About } from "../sections/About";
import { CaseStudies } from "../sections/CaseStudies";
import { Contact } from "../sections/Contact";
import { Engineering } from "../sections/Engineering";
import { Experience } from "../sections/Experience";
import { Hero } from "../sections/Hero";
import { Profiles } from "../sections/Profiles";
import { Projects } from "../sections/Projects";
import { Skills } from "../sections/Skills";
import { Videos } from "../sections/Videos";
import { Writing } from "../sections/Writing";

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
      <CaseStudies />
      <Engineering />
      <Writing />
      <Videos />
      <Profiles />
      <Contact />
    </>
  );
}
