// Ordered project list will be populated in Stage 5.
export const projects = [];

export const publishedProjects = projects.filter((project) => !project.draft);

export function getProjectBySlug(slug) {
  return publishedProjects.find((project) => project.slug === slug) || null;
}

export function getAdjacentProjects(slug) {
  if (publishedProjects.length === 0) return { prev: null, next: null };
  const idx = publishedProjects.findIndex((project) => project.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  const prev =
    publishedProjects[(idx - 1 + publishedProjects.length) % publishedProjects.length];
  const next = publishedProjects[(idx + 1) % publishedProjects.length];
  return { prev, next };
}
