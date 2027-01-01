import { AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { ProjectDialog } from "../components/ProjectDialog";
import { ProjectPreview } from "../components/ProjectPreview";
import { RepoButton } from "../components/RepoButton";
import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { TechIcon } from "../components/TechIcon";
import { projects, type Project } from "../data/projects";
import { trackPointer } from "../lib/ui";

type CardProps = { project: Project; wide: boolean; onOpen: () => void };

function ProjectCard({ project, wide, onOpen }: CardProps) {
  return (
    <article
      onMouseMove={trackPointer}
      className={`card spot group flex h-full flex-col overflow-hidden hover:-translate-y-1.5 ${wide ? "lg:flex-row" : ""}`}
    >
      <div
        className={`h-56 border-line bg-ink ${wide ? "border-b lg:h-auto lg:w-1/2 lg:border-b-0 lg:border-r" : "border-b"}`}
        style={{ backgroundImage: "radial-gradient(120% 100% at 50% 0%, #2563eb12, transparent 70%)" }}
      >
        <ProjectPreview project={project} />
      </div>
      <div className={`relative flex flex-1 flex-col p-6 ${wide ? "lg:p-8" : ""}`}>
        <p className="flex flex-wrap justify-between gap-2 text-xs font-semibold">
          <span className="text-cyan">{project.category}</span>
          <span className="text-mute">{project.status}</span>
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-mute">{project.description}</p>
        <ul className="mt-5 flex gap-2.5" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t.name} title={t.name} className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-ink">
              <TechIcon tech={t} size={17} />
              <span className="sr-only">{t.name}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-3">
          <button className="btn-ghost" onClick={onOpen}>
            View Project
            <ArrowUpRight size={16} aria-hidden />
          </button>
          <RepoButton project={project} />
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <Section
      id="projects"
      title={
        <>
          Featured <span className="grad">Projects</span>
        </>
      }
      intro="The kinds of work I build. Previews are illustrations until screenshots are added."
    >
      <div className="grid gap-6 lg:grid-cols-6">
        {projects.map((project, i) => {
          // Cards sit two per row; an odd one out at the end takes the full row.
          const wide = i === projects.length - 1 && i % 2 === 0;
          return (
            <Reveal key={project.title} delay={(i % 2) * 0.08} className={wide ? "lg:col-span-6" : "lg:col-span-3"}>
              <ProjectCard project={project} wide={wide} onOpen={() => setSelected(project)} />
            </Reveal>
          );
        })}
      </div>
      <AnimatePresence>
        {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </Section>
  );
}
