import type { Project } from "../data/projects";
import { tech } from "../data/tech";
import { toast } from "../lib/ui";
import { TechIcon } from "./TechIcon";

export function RepoButton({ project }: { project: Project }) {
  if (!project.showGithub) return null;
  const icon = <TechIcon tech={{ ...tech.github, color: "currentColor" }} size={16} />;
  return project.github ? (
    <a className="btn-ghost" href={project.github} target="_blank" rel="noreferrer">
      {icon}
      GitHub
    </a>
  ) : (
    <button className="btn-ghost text-mute" onClick={() => toast("The repository link hasn’t been added yet.")}>
      {icon}
      GitHub
    </button>
  );
}
