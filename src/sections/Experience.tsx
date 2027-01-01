import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { TechIcon } from "../components/TechIcon";
import { experience } from "../data/experience";
import { profile } from "../data/profile";

const RoleFact = ({ value, label }: { value: string; label: string }) =>
  value ? (
    <span>{value}</span>
  ) : (
    <span className="rounded-md border border-dashed border-mute/50 px-2 py-0.5 text-mute">{label} to be confirmed</span>
  );

export function Experience() {
  const timeline = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: timeline, offset: ["start 75%", "end 55%"] });
  const { title, company, dates } = profile.role;

  return (
    <Section
      id="experience"
      title={
        <>
          Professional <span className="grad">Experience</span>
        </>
      }
      intro="What my web development work covers, from storefront themes to backend systems."
    >
      <div className="mb-10 flex flex-wrap items-center gap-3 text-sm font-semibold" aria-label="Current role">
        <RoleFact value={title} label="Job title" />
        <RoleFact value={company} label="Company" />
        <RoleFact value={dates} label="Dates" />
      </div>
      <div ref={timeline} className="relative">
        <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-line md:left-1/2" />
        <motion.div
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-gradient-to-b from-blue via-violet to-cyan md:left-1/2"
        />
        <ol className="space-y-6 md:space-y-2">
          {experience.map((item, i) => (
            <li key={item.title} className={`relative pl-14 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12"}`}>
              <span
                aria-hidden
                className={`absolute left-0 top-4 grid h-10 w-10 place-items-center rounded-full border border-line bg-ink ${i % 2 ? "md:-left-5" : "md:left-auto md:-right-5"}`}
              >
                <TechIcon tech={item.tech[0]} size={18} />
              </span>
              <Reveal>
                <div className="card p-5 hover:border-violet/50">
                  <h3 className="font-display text-base font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{item.text}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-mute">
                    {item.tech.map((t) => (
                      <li key={t.name} className="flex items-center gap-1.5">
                        <TechIcon tech={t} size={13} />
                        {t.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
