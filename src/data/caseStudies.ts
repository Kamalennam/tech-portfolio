import type { CaseStudy } from "./types";

/**
 * Engineering case studies. The section is hidden when no entry is visible.
 * Link to a full write-up with `url`, or to a project page with `projectId`.
 * Each entry below summarizes decisions already documented on its project page.
 */
export const caseStudies: readonly CaseStudy[] = [
  {
    id: "theez-shared-order-backend",
    title: "One order backend for three apps",
    summary:
      "How a single FastAPI service served the customer, vendor, and delivery apps, including at peak order times.",
    challenge:
      "Three clients had to share authentication, payments, and notifications without drifting apart, and high-traffic reads were reaching MongoDB directly.",
    approach:
      "One backend owns the order rules. Redis sits in front of hot endpoints, Celery takes work that can finish after the response, and payment requests are idempotent so a retry cannot charge twice.",
    tags: ["FastAPI", "Redis", "Celery", "Idempotency", "AWS ECS"],
    projectId: "food-delivery",
    visible: true,
    order: 1,
  },
  {
    id: "edutrackio-role-scoped-access",
    title: "Role-scoped access for parents, staff, and admins",
    summary:
      "Keeping Parent, Staff, and Admin permissions consistent across every API in a school platform.",
    challenge:
      "Access rules for three roles had to stay consistent across every API, and student-record reads needed to be fast enough for daily use.",
    approach:
      "Role checks live in middleware alongside JWT refresh, so rules are not copied into each handler. Record queries use compound indexes and projections.",
    tags: ["RBAC", "JWT", "MongoDB indexing", "AWS Lambda"],
    projectId: "education-management",
    visible: true,
    order: 2,
  },
  {
    id: "ai-job-agent-explainable-matching",
    title: "Explainable resume-to-job matching",
    summary:
      "Prototype design notes on parsing inconsistent resume PDFs and keeping match scores explainable.",
    challenge:
      "Resume PDFs are inconsistent, and a match result has to be explainable rather than an opaque score.",
    approach:
      "PyMuPDF is the primary parser with pdfplumber as a fallback, and parsing runs in Celery workers. The current score is deterministic, built from skills, role, experience, and projects.",
    tags: ["PyMuPDF", "Celery", "Beanie", "Prototype"],
    projectId: "ai-job-agent",
    visible: true,
    order: 3,
  },
];
