import { tech, type Tech } from "./tech";

/** `glow` is the hover colour as "red green blue". */
export const services: { title: string; tech: Tech; glow: string; text: string; list: string[] }[] = [
    {
      title: "Website Development",
      tech: tech.react,
      glow: "79 140 255",
      text: "Responsive, fast websites and web apps, from a business site to a custom application.",
      list: ["WordPress development and customization", "Laravel and PHP backends", "Maintenance and enhancements"],
    },
    {
      title: "E-commerce Development",
      tech: tech.shopify,
      glow: "155 107 255",
      text: "Online stores that are easy to run and pleasant to buy from.",
      list: ["Shopify stores and theme customization", "Custom Shopify apps and integrations", "Magento to Shopify migration"],
    },
    {
      title: "Automation & API Integrations",
      tech: tech.cloudflare,
      glow: "14 116 144",
      text: "Connect your tools so routine work happens on its own.",
      list: ["REST API and CallRail integrations", "Cloudflare Workers", "Slack, Zapier and Make"],
    },
  ];
