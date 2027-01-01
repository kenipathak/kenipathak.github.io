import { Bot, Braces, Droplet, Phone } from "lucide-react";
import type { Tech } from "../data/tech";

const glyphs = { api: Braces, liquid: Droplet, ai: Bot, phone: Phone };

export function TechIcon({ tech, size = 24 }: { tech: Tech; size?: number }) {
  if (tech.glyph) {
    const Glyph = glyphs[tech.glyph];
    return <Glyph size={size} color={tech.color} aria-hidden />;
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={tech.color} aria-hidden className="shrink-0">
      <path d={tech.path} />
    </svg>
  );
}
