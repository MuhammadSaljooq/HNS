// Copy from the Next Higher Solutions page mockups (services).

export type Service = {
  name: string;
  blurb: string;
};

export type ServiceGroup = {
  id: string;
  title: string;
  summary: string;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "software",
    title: "Custom Software Solutions",
    summary: "Powerful, business-focused tools built around the way you work.",
    services: [
      {
        name: "Customer Relationship Management (CRM)",
        blurb:
          "Manage customers, leads, quotes, follow-ups, and communication in one place.",
      },
      {
        name: "Employee Management",
        blurb: "Handle scheduling, clock in/out, time tracking, and team performance.",
      },
      {
        name: "Workflow Automation",
        blurb:
          "Automate repetitive tasks, reminders, and communications to save time and reduce errors.",
      },
      {
        name: "Job Management",
        blurb:
          "Track jobs from start to finish with task assignments, progress updates, and photo documentation (before & after).",
      },
      {
        name: "Customer Engagement",
        blurb:
          "Stay connected with scheduling, text messaging (SMS), reminders, and lead capture.",
      },
      {
        name: "Smart Receptionist",
        blurb:
          "Automated call handling, customer inquiries, and routing to keep your business responsive.",
      },
      {
        name: "Bookkeeping",
        blurb:
          "Track income, expenses, invoices, and financial activity to keep your business organized.",
      },
      {
        name: "Cloud Solutions",
        blurb: "Secure, reliable access to your business data and tools — anytime, anywhere.",
      },
    ],
  },
  {
    id: "professional",
    title: "Professional Services",
    summary: "Additional services to establish, grow, and support your business.",
    services: [
      {
        name: "Website Development",
        blurb:
          "Custom, modern websites designed to showcase your business and convert more customers.",
      },
      {
        name: "Search Engine Optimization (SEO)",
        blurb:
          "Improve your online visibility, attract qualified leads, and help customers find your business easier.",
      },
      {
        name: "Ongoing Support",
        blurb:
          "Reliable, long-term support, updates, and enhancements to keep your software running smoothly.",
      },
    ],
  },
];

/** The three assurances under the services CTA. */
export const assurances = [
  "Tailored to your needs",
  "Flexible & scalable",
  "Designed for results",
];
