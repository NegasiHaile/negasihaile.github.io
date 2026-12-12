import { projects } from "@/data/projects";
import { ProjectType } from "@/types";

/** URL slug for a project page, e.g. "AfroCXR: Afro Chest X-ray" → "afrocxr-afro-chest-x-ray". */
export const getProjectSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const getProjectHref = (title: string) =>
  `/projects/${getProjectSlug(title)}/`;

/**
 * Plain-text description for search results and link previews (~160 chars):
 * the summary if there is one, else the description cut at a word boundary.
 */
export const getProjectDescription = (project: ProjectType): string => {
  const text =
    project.summary ??
    (typeof project.description === "string"
      ? project.description
      : `${project.title.trim()}, a ${project.sub_category.toLowerCase()} project by Negasi Haile Abadi.`);
  const clean = text.replace(/\s+/g, " ").trim();
  // Hand-written summaries are kept whole; long descriptions are trimmed.
  if (project.summary || clean.length <= 160) return clean;
  return `${clean.slice(0, 157).replace(/\s+\S*$/, "")}…`;
};

export const getProjectBySlug =(slug: string): ProjectType | undefined =>
  projects.find((project) => getProjectSlug(project.title) === slug);
