// Contact details below are placeholders — replace before launch.

export type NavChild = { label: string; href: string; blurb?: string };
export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export type Social = { label: string; href: string };

export const site = {
  /** Compact wordmark. */
  name: "NHS",
  /** Expanded brand name, used in metadata and the footer. */
  fullName: "Next Higher Solutions",
  tagline: "Built around you. Driven by results.",
  /** Short headline used in metadata titles. */
  headline: "Your Business, Our Software",
  description:
    "Next Higher Solutions builds custom software around the way your business works — helping you simplify operations, improve efficiency, and get more value from your investment.",
  email: "hello@nexthighersolution.com",
  phone: "+1 (555) 018-2049",
  whatsapp: "+15550182049",
  location: "Remote-first · Austin · London",
  domain: "nexthighersolution.com",

  socials: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "GitHub", href: "https://github.com" },
    { label: "X", href: "https://x.com" },
  ] satisfies Social[],

  nav: [
    { label: "About", href: "/about" },
    {
      label: "Services",
      href: "/services",
      children: [
        { label: "Custom Software Solutions", href: "/services#software" },
        { label: "Professional Services", href: "/services#professional" },
      ],
    },
    {
      label: "Industries",
      href: "/industries",
      children: [
        { label: "All industries", href: "/industries" },
        { label: "Insurance Agencies", href: "/industries/insurance-agencies" },
        { label: "Home Services", href: "/industries/home-services" },
        { label: "Construction & Contracting", href: "/industries/construction" },
        { label: "Auto Repair & Service", href: "/industries/auto-repair" },
        { label: "Landscaping & Outdoor", href: "/industries/landscaping" },
        { label: "Medical Offices & Healthcare", href: "/industries/medical-offices" },
        { label: "Cabin Rentals & Hospitality", href: "/industries/cabin-rentals" },
        { label: "And More", href: "/industries/and-more" },
      ],
    },
    { label: "Case Studies", href: "/case-studies" },
  ] satisfies NavItem[],
} as const;

export type Site = typeof site;
