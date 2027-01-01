import { logos } from "./logos";

export type Tech = { name: string; color: string; path?: string; glyph?: "api" | "liquid" | "ai" | "phone" };

const brand = (name: string, path: string, color: string): Tech => ({ name, path, color });

export const tech = {
  html: brand("HTML5", logos.html, "#E34F26"),
  css: brand("CSS3", logos.css, "#1572b6"),
  js: brand("JavaScript", logos.javascript, "#d4a800"),
  ts: brand("TypeScript", logos.typescript, "#3178c6"),
  react: brand("React", logos.react, "#087ea4"),
  tailwind: brand("Tailwind CSS", logos.tailwind, "#06B6D4"),
  php: brand("PHP", logos.php, "#6b70b3"),
  laravel: brand("Laravel", logos.laravel, "#FF2D20"),
  mysql: brand("MySQL", logos.mysql, "#4479a1"),
  rest: { name: "REST APIs", color: "#0e7490", glyph: "api" } as Tech,
  shopify: brand("Shopify", logos.shopify, "#7AB55C"),
  liquid: { name: "Liquid", color: "#1d7fb0", glyph: "liquid" } as Tech,
  wp: brand("WordPress", logos.wordpress, "#21759b"),
  woo: brand("WooCommerce", logos.woocommerce, "#873eff"),
  git: brand("Git", logos.git, "#F05032"),
  github: brand("GitHub", logos.github, "#181717"),
  cloudflare: brand("Cloudflare", logos.cloudflare, "#F38020"),
  zapier: brand("Zapier", logos.zapier, "#ff6a2b"),
  make: brand("Make", logos.make, "#b06cff"),
  slack: brand("Slack", logos.slack, "#e0569a"),
  node: brand("Node.js", logos.node, "#5FA04E"),
  chatgpt: brand("ChatGPT", logos.openai, "#0f8f74"),
  claude: brand("Claude", logos.claude, "#D97757"),
  aidev: { name: "AI-assisted development", color: "#9b6bff", glyph: "ai" } as Tech,
  callrail: { name: "CallRail", color: "#2563eb", glyph: "phone" } as Tech,
  magento: brand("Magento", logos.magento, "#f46f25"),
  whatsapp: brand("WhatsApp", logos.whatsapp, "#25d366"),
};

/** Logos in the scrolling strip under the hero. */
export const marqueeTech: Tech[] = [
  tech.react, tech.laravel, tech.php, tech.shopify, tech.js, tech.ts,
  tech.wp, tech.mysql, tech.node, tech.html, tech.css, tech.cloudflare,
];
