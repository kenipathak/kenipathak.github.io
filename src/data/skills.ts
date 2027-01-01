import { tech, type Tech } from "./tech";

export const skillCategories = ["Frontend", "Backend", "E-commerce & CMS", "Tools, Automation & AI"] as const;
export type SkillCategory = (typeof skillCategories)[number];

const list: [SkillCategory, Tech, string][] = [
    ["Frontend", tech.html, "Semantic, accessible page structure"],
    ["Frontend", tech.css, "Responsive layouts and motion"],
    ["Frontend", tech.js, "Interactive behaviour in the browser"],
    ["Frontend", tech.ts, "Typed, maintainable front-end code"],
    ["Frontend", tech.react, "Component-based interfaces"],
    ["Frontend", tech.tailwind, "Utility-first styling"],
    ["Backend", tech.php, "Server-side application logic"],
    ["Backend", tech.laravel, "Structured backend applications"],
    ["Backend", tech.mysql, "Data modelling and queries"],
    ["Backend", tech.rest, "Third-party and custom integrations"],
    ["E-commerce & CMS", tech.shopify, "Stores, themes and metafields"],
    ["E-commerce & CMS", tech.liquid, "Shopify theme templating"],
    ["E-commerce & CMS", tech.wp, "Content-managed websites"],
    ["E-commerce & CMS", tech.woo, "Online stores on WordPress"],
    ["Tools, Automation & AI", tech.git, "Version control"],
    ["Tools, Automation & AI", tech.github, "Repositories and collaboration"],
    ["Tools, Automation & AI", tech.cloudflare, "Workers and automation workflows"],
    ["Tools, Automation & AI", tech.zapier, "No-code app workflows"],
    ["Tools, Automation & AI", tech.make, "Visual automation scenarios"],
    ["Tools, Automation & AI", { ...tech.slack, name: "Slack Integrations" }, "Notifications and team workflows"],
    ["Tools, Automation & AI", tech.callrail, "Call tracking integrations"],
    ["Tools, Automation & AI", tech.chatgpt, "Research, drafting and debugging"],
    ["Tools, Automation & AI", tech.claude, "Code review and problem solving"],
    ["Tools, Automation & AI", tech.aidev, "AI-assisted coding and prompt engineering"],
];

/** Every skill. The resume lists all of them. */
export const skills = list.map(([category, tech, note]) => ({ category, tech, note }));

const featured = [
  tech.js, tech.ts, tech.react,
  tech.php, tech.laravel, tech.mysql, tech.rest,
  tech.shopify, tech.liquid, tech.wp,
  tech.cloudflare, tech.aidev,
];

/** The shorter list shown in the Skills section. */
export const featuredSkills = skills.filter((s) => featured.includes(s.tech));
