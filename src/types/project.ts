export interface Project {
  id: number;
  slug: string;
  featured: boolean;
  industry: string;
  name: string;
  services: string;
  package: string;
  packageDetails: string[];
  result: string;
  resultLabel: string;
  resultHighlight: string;
  tags: string[];
  bgColor: string;
  emoji: string;
  duration: string;
  budget: string;
  websiteLink: string;
  projectType: string;
  /** Path under /public — e.g. /projects/restaurant-group.jpg */
  image: string;
}

export interface ProjectsFile {
  projects: Project[];
}
