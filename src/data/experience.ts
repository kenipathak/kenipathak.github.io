import { tech, type Tech } from "./tech";

export const experience: { title: string; text: string; tech: Tech[] }[] = [
    {
      title: "Shopify theme development and customization",
      text: "Building and adapting themes, product templates and metafields around each store’s needs.",
      tech: [tech.shopify, tech.liquid, tech.js],
    },
    {
      title: "Magento to Shopify migrations",
      text: "Moving stores to Shopify while preserving product data, custom fields and shipping setup.",
      tech: [tech.shopify],
    },
    {
      title: "Laravel and PHP backend development",
      text: "Application logic, database design and admin functionality.",
      tech: [tech.laravel, tech.php, tech.mysql],
    },
    {
      title: "API integrations",
      text: "Connecting websites and stores with third-party services and data sources.",
      tech: [tech.rest, tech.php],
    },
    {
      title: "E-commerce functionality development",
      text: "Custom store features, including product and checkout-related behaviour.",
      tech: [tech.shopify, tech.woo],
    },
    {
      title: "Automation with Cloudflare and third-party platforms",
      text: "Replacing repetitive manual steps with event-driven workflows and notifications.",
      tech: [tech.cloudflare, tech.slack, tech.zapier],
    },
    {
      title: "Client project delivery and maintenance",
      text: "Shipping client work and keeping it updated, fixed and reliable afterwards.",
      tech: [tech.git, tech.wp],
    },
  ];
