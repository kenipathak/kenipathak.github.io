import { tech, type Tech } from "./tech";

export const experience: { title: string; text: string; tech: Tech[] }[] = [
    {
      title: "Shopify store and theme development",
      text: "Setting up and customizing stores, themes, product templates and metafields, and optimizing the storefront.",
      tech: [tech.shopify, tech.liquid, tech.js],
    },
    {
      title: "Magento to Shopify migrations",
      text: "Moving stores to Shopify while preserving product data, custom fields and shipping setup.",
      tech: [tech.shopify],
    },
    {
      title: "Laravel and PHP backend development",
      text: "Database-driven applications, backend functionality and custom business logic.",
      tech: [tech.laravel, tech.php, tech.mysql],
    },
    {
      title: "REST API and CallRail integrations",
      text: "Connecting websites and stores with CallRail and other third-party services.",
      tech: [tech.rest, tech.callrail, tech.php],
    },
    {
      title: "Custom Shopify applications and e-commerce features",
      text: "Custom apps, integrations and store features, including product and checkout-related behaviour.",
      tech: [tech.shopify, tech.woo],
    },
    {
      title: "Automation with Cloudflare Workers",
      text: "Replacing repetitive manual steps with event-driven workflows and notifications.",
      tech: [tech.cloudflare, tech.slack, tech.zapier],
    },
    {
      title: "WordPress development and customization",
      text: "Responsive business websites, custom PHP functionality, and ongoing maintenance and enhancements.",
      tech: [tech.wp, tech.php],
    },
    {
      title: "AI-assisted development",
      text: "Using ChatGPT and Claude for coding, problem-solving and smarter development workflows.",
      tech: [tech.chatgpt, tech.claude],
    },
  ];
