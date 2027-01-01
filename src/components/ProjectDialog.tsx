import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import type { Project } from "../data/projects";
import { sectionLink } from "../lib/ui";
import { ProjectPreview } from "./ProjectPreview";
import { RepoButton } from "./RepoButton";

export function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && close()}
      aria-labelledby="dlg-h"
      className="m-auto max-h-[90vh] w-[min(40rem,calc(100%-2rem))] overflow-y-auto rounded-2xl border border-line bg-panel p-0 text-text backdrop:bg-slate-900/50 backdrop:backdrop-blur-sm"
    >
      <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <div className="group h-52 border-b border-line bg-ink">
          <ProjectPreview project={project} />
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 id="dlg-h" className="font-display text-2xl font-semibold">
              {project.title}
            </h3>
            <button className="btn-ghost !min-h-10 !px-2.5" aria-label="Close" onClick={close}>
              <X size={18} />
            </button>
          </div>
          <p className="mt-1 text-sm text-cyan">
            {project.category}, {project.status.toLowerCase()}
          </p>
          <p className="mt-4 leading-relaxed text-mute">{project.description}</p>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm marker:text-violet">
            {project.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {project.status === "Client work" && (
            <p className="mt-4 rounded-xl border border-line p-3 text-sm text-mute">
              Client work is private, so there’s no public link. I’m happy to talk through it.
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a className="btn-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                Visit site
              </a>
            )}
            <a className="btn-primary" {...sectionLink("contact", close)}>
              Ask about this
            </a>
            <RepoButton project={project} />
          </div>
        </div>
      </motion.div>
    </dialog>
  );
}
