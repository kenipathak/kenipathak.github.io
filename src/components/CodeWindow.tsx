import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { profile } from "../data/profile";
import { tech } from "../data/tech";
import { TechIcon } from "./TechIcon";

const Keyword = ({ children }: { children: ReactNode }) => <span className="text-violet">{children}</span>;
const Str = ({ children }: { children: ReactNode }) => <span className="text-cyan">'{children}'</span>;

const lines: ReactNode[] = [
  <><Keyword>const</Keyword>{" developer = {"}</>,
  <>{"  name: "}<Str>{profile.name}</Str>,</>,
  <>{"  role: "}<Str>Full Stack Developer</Str>,</>,
  <>{"  base: "}<Str>Vadodara, IN</Str>,</>,
  "  builds: [",
  <>{"    "}<Str>web apps</Str>,</>,
  <>{"    "}<Str>online stores</Str>,</>,
  <>{"    "}<Str>automations</Str>,</>,
  "  ],",
  "};",
  null,
  <>
    <Keyword>export default</Keyword>
    {" developer;"}
    <span className="caret ml-1 inline-block h-4 w-[7px] translate-y-0.5 bg-blue" />
  </>,
];

export function CodeWindow() {
  return (
    <div className="card overflow-hidden shadow-2xl shadow-blue/10">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3 font-mono text-xs text-mute">
        <TechIcon tech={tech.ts} size={14} />
        <span className="text-text">keni.ts</span>
        <span className="ml-4 flex items-center gap-1.5">
          <TechIcon tech={tech.shopify} size={14} />
          product.liquid
        </span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-6 sm:p-5 sm:text-[13px]">
        {lines.map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0.15, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.07 }}>
            <span className="mr-4 inline-block w-5 select-none text-right text-mute/50">{i + 1}</span>
            {line}
          </motion.div>
        ))}
      </pre>
    </div>
  );
}
