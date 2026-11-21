export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

export function setMeta(attribute: "name" | "property", key: string, content: string) {
  const tag = document.querySelector(`meta[${attribute}="${key}"]`);
  if (tag) tag.setAttribute("content", content);
}
