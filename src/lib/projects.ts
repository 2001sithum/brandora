import projectsData from "@/content/projects.json";
import type { Project } from "@/types/project";

export const projects: Project[] = projectsData.projects;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}
