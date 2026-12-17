import type { Article } from "./types";

/**
 * Technical writing. The section is hidden until at least one article is visible.
 *
 * Example:
 * {
 *   id: "designing-tenant-aware-access-control",
 *   title: "Designing tenant-aware access control",
 *   summary: "One or two sentences.",
 *   url: "https://example.com/post",
 *   publishedAt: "2026-01-15",
 *   platform: "Personal blog",
 *   tags: ["PostgreSQL", "Multi-tenancy"],
 *   visible: true,
 * }
 */
export const articles: readonly Article[] = [];
