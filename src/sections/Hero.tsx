import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Download, MapPin } from "lucide-react";
import type { PointerEvent } from "react";
import { CodeWindow } from "../components/CodeWindow";
import { SocialLinks } from "../components/SocialLinks";
import { TechIcon } from "../components/TechIcon";
import { profile } from "../data/profile";
import { showProjects } from "../data/projects";
import { tech, type Tech } from "../data/tech";
import { downloadResume } from "../lib/resume";
import { prefersReducedMotion, sectionLink } from "../lib/ui";

/** `depth` is how far a logo drifts with the pointer. `wide` logos are hidden on phones. */
type FloatingLogo = { tech: Tech; pos: string; depth: number; wide?: boolean };

const floating: FloatingLogo[] = [
  { tech: tech.react, pos: "left-[2%] top-[2%]", depth: 26 },
  { tech: tech.shopify, pos: "right-[8%] top-0", depth: 18 },
  { tech: tech.ts, pos: "right-0 top-[38%]", depth: 30, wide: true },
  { tech: tech.laravel, pos: "left-0 top-[46%]", depth: 16, wide: true },
  { tech: tech.php, pos: "left-[9%] bottom-0", depth: 24 },
  { tech: tech.js, pos: "left-[46%] bottom-[1%]", depth: 14, wide: true },
  { tech: tech.cloudflare, pos: "right-[3%] bottom-[5%]", depth: 22 },
  { tech: tech.github, pos: "left-[42%] top-[1%]", depth: 12, wide: true },
];

type LogoProps = { item: FloatingLogo; index: number; x: MotionValue<number>; y: MotionValue<number> };

function Logo({ item, index, x, y }: LogoProps) {
  const dx = useTransform(x, (v) => v * item.depth);
  const dy = useTransform(y, (v) => v * item.depth);
  return (
    <motion.div style={{ x: dx, y: dy }} className={`absolute z-10 ${item.pos} ${item.wide ? "hidden sm:block" : ""}`}>
      <div
        className="float grid h-12 w-12 place-items-center rounded-2xl border border-line bg-panel shadow-xl sm:h-16 sm:w-16"
        style={{ animationDelay: `${-index * 0.9}s`, boxShadow: `0 12px 28px -14px ${item.tech.color}` }}
        title={item.tech.name}
      >
        <TechIcon tech={item.tech} size={28} />
        <span className="sr-only">{item.tech.name}</span>
      </div>
    </motion.div>
  );
}

const enter = (delay: number) => ({
  initial: { opacity: 0.3, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6 },
});

export function Hero() {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 60, damping: 18 });
  const y = useSpring(pointerY, { stiffness: 60, damping: 18 });

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const box = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - box.left) / box.width - 0.5);
    pointerY.set((e.clientY - box.top) / box.height - 0.5);
  };

  return (
    <section
      id="home"
      onPointerMove={onPointerMove}
      className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36"
      style={{
        background:
          "radial-gradient(70% 60% at 85% 20%, #7c3aed14, transparent 70%), radial-gradient(60% 55% at 0% 0%, #2563eb14, transparent 70%)",
      }}
    >
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.08fr_1fr]">
        <div>
          <motion.p {...enter(0)} className="font-mono text-xs font-medium tracking-[0.22em] text-cyan">
            {`HELLO, I'M ${profile.name.toUpperCase()}`}
          </motion.p>
          <motion.h1
            {...enter(0.08)}
            className="mt-5 font-display text-[2.4rem] font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[3.6rem]"
          >
            I build and migrate <span className="grad">Shopify stores</span>, with <span className="grad">Laravel backends</span> and automation.
          </motion.h1>
          <motion.p {...enter(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
            From custom themes and WordPress sites to API integrations and Cloudflare workflows, I help businesses sell online
            and cut down on manual work.
          </motion.p>
          <motion.div {...enter(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a {...sectionLink(showProjects ? "projects" : "services")} className="btn-primary group">
              {showProjects ? "Explore My Work" : "See How I Can Help"}
              <ArrowRight size={17} className="transition group-hover:translate-x-1" aria-hidden />
            </a>
            <button className="btn-ghost" onClick={downloadResume}>
              <Download size={17} aria-hidden />
              Download Resume
            </button>
          </motion.div>
          <motion.div {...enter(0.32)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <SocialLinks />
            <p className="flex items-center gap-2 text-sm text-mute">
              <MapPin size={15} aria-hidden />
              {profile.location}
            </p>
          </motion.div>
        </div>
        <div className="relative mx-auto w-full max-w-[520px] px-3 py-14 sm:px-10 sm:py-16">
          {floating.map((item, i) => (
            <Logo key={item.tech.name} item={item} index={i} x={x} y={y} />
          ))}
          <CodeWindow />
        </div>
      </div>
      <ul className="wrap mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm font-medium text-mute">
        {profile.positioning.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
    </section>
  );
}
