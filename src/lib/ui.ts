import type { MouseEvent } from "react";
import { showProjects } from "../data/projects";

export const navItems = ["Home", ...(showProjects ? ["Projects"] : []), "About", "Skills", "Experience", "Services", "Contact"];

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Props for an in-page link that scrolls smoothly to a section. */
export const sectionLink = (id: string, before?: () => void) => ({
  href: `#${id}`,
  onClick: (e: MouseEvent) => {
    e.preventDefault();
    before?.();
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  },
});

/** Show a short message at the bottom of the screen (rendered by <Overlay />). */
export const toast = (message: string) => window.dispatchEvent(new CustomEvent("toast", { detail: message }));

/** Move the glow on a `.spot` card to the pointer. */
export function trackPointer(e: MouseEvent<HTMLElement>) {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
}
