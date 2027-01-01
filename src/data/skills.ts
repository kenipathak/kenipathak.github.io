import { tech, type Tech } from "./tech";

export const skillCategories = ["Frontend", "Backend", "E-commerce & CMS", "Tools & Automation", "AI & Productivity"] as const;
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
    ["Tools & Automation", tech.git, "Version control"],
    ["Tools & Automation", tech.github, "Repositories and collaboration"],
    ["Tools & Automation", tech.cloudflare, "Workers and automation workflows"],
    ["Tools & Automation", tech.zapier, "No-code app workflows"],
    ["Tools & Automation", tech.make, "Visual automation scenarios"],
    ["Tools & Automation", { ...tech.slack, name: "Slack Integrations" }, "Notifications and team workflows"],
    ["Tools & Automation", tech.callrail, "Call tracking integrations"],
    ["AI & Productivity", tech.chatgpt, "Research, drafting and debugging"],
    ["AI & Productivity", tech.claude, "Code review and problem solving"],
    ["AI & Productivity", tech.aidev, "AI-assisted coding and prompt engineering"],
];

export const skills = list.map(([category, tech, note]) => ({ category, tech, note }));
