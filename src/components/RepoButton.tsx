import type { Project } from "../data/projects";
import { tech } from "../data/tech";
import { TechIcon } from "./TechIcon";

export function RepoButton({ project }: { project: Project }) {
  if (!project.github) return null;
  return (
    <a className="btn-ghost" href={project.github} target="_blank" rel="noreferrer">
      <TechIcon tech={{ ...tech.github, color: "currentColor" }} size={16} />
      GitHub
    </a>
  );
}
