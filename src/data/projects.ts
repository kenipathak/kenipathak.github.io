import { tech, type Tech } from "./tech";

export type Project = {
  title: string;
  category: string;
  /** Illustration shown until `image` is set */
  preview: "store" | "code" | "migrate" | "flow" | "order";
  status: "Client work" | "In development" | "Live";
  description: string;
  points: string[];
  tech: Tech[];
  /** Screenshot in public/, e.g. "shop.png" */
  image?: string;
  liveUrl?: string;
  /** Repository URL. The GitHub button appears once this is set. */
  github?: string;
};

/** Set to true to show projects on the site, in the menu and in the resume. */
export const showProjects: boolean = false;

export const projects: Project[] = [
    {
      title: "Shopify E-commerce Development",
      category: "E-commerce",
      preview: "store",
      status: "Client work",
      description:
        "Custom Shopify development, theme customization, product templates, metafields, and checkout-related functionality.",
      points: [
        "Theme customization and custom sections",
        "Product templates driven by metafields",
        "Checkout-related functionality",
      ],
      tech: [tech.shopify, tech.liquid, tech.js, tech.css],
    },
    {
      title: "Laravel Backend Applications",
      category: "Backend",
      preview: "code",
      status: "Client work",
      description: "Backend development, database management, API integrations, and business logic implementation.",
      points: ["Business logic and application structure", "Database management", "Third-party API integrations"],
      tech: [tech.laravel, tech.php, tech.mysql, tech.rest],
    },
    {
      title: "E-commerce Platform Migration",
      category: "Migration",
      preview: "migrate",
      status: "Client work",
      description: "Magento to Shopify migration with product data preservation, custom metafields, and shipping configuration.",
      points: ["Product data preserved across platforms", "Custom metafields for extra product data", "Shipping configuration"],
      tech: [tech.shopify, tech.php, tech.mysql],
    },
    {
      title: "Business Automation",
      category: "Automation",
      preview: "flow",
      status: "Client work",
      description: "Workflow automation using Cloudflare, Slack, Shopify, and third-party APIs.",
      points: [
        "Events from Shopify trigger workflows",
        "Cloudflare runs the automation logic",
        "Updates delivered to Slack and other APIs",
      ],
      tech: [tech.cloudflare, tech.slack, tech.shopify, tech.rest],
    },
    {
      title: "Personal Business Ordering Platform",
      category: "Personal project",
      preview: "order",
      status: "In development",
      description: "Developing an ordering experience with a React frontend, admin panel, and WhatsApp-based ordering workflow.",
      points: [
        "React storefront for browsing and ordering",
        "Admin panel for managing the business side",
        "Orders handled through a WhatsApp workflow",
      ],
      tech: [tech.react, tech.ts, tech.tailwind],
    },
  ];
