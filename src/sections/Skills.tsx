import { AnimatePresence, motion } from "framer-motion";
import { useState, type CSSProperties } from "react";
import { Section } from "../components/Section";
import { TechIcon } from "../components/TechIcon";
import { featuredSkills, skillCategories } from "../data/skills";
import { trackPointer } from "../lib/ui";

const filters = ["All", ...skillCategories];

/** "#087ea4" -> "8 126 164" */
const hexToRgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

export function Skills() {
  const [filter, setFilter] = useState("All");
  const shown = featuredSkills.filter((s) => filter === "All" || s.category === filter);

  return (
    <Section
      id="skills"
      title={
        <>
          Skills & <span className="grad">Technology Stack</span>
        </>
      }
      intro="The main tools I use to build, connect and ship. Pick a category to narrow the list."
    >
      <div role="group" aria-label="Filter skills by category" className="mb-8 flex flex-wrap gap-2">
        {filters.map((name) => {
          const on = filter === name;
          return (
            <button
              key={name}
              aria-pressed={on}
              onClick={() => setFilter(name)}
              className={`relative min-h-11 rounded-full border px-4 text-sm font-semibold transition ${on ? "border-transparent text-white" : "border-line text-mute hover:text-text"}`}
            >
              {on && (
                <motion.span
                  layoutId="pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#2f6fe8] to-[#7c4ddb]"
                />
              )}
              <span className="relative">{name}</span>
            </button>
          );
        })}
      </div>
      <motion.ul layout className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map(({ tech, note, category }) => (
            <motion.li
              key={tech.name}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
            >
              <div
                onMouseMove={trackPointer}
                className="card spot group h-full p-4 hover:-translate-y-1 sm:p-5"
                style={{ "--glow": hexToRgb(tech.color) } as CSSProperties}
              >
                <TechIcon tech={tech} size={34} />
                <h3 className="mt-4 break-words font-display text-sm font-semibold sm:text-base">{tech.name}</h3>
                <p className="mt-1.5 text-[13px] leading-snug text-mute">{note}</p>
                <span className="sr-only">{category}</span>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}
