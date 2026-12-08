// Copy from the Next Higher Solutions page mockups (industries + 7 industry pages).

export type Capability = { title: string; body: string };

export type Industry = {
  slug: string;
  /** Full name, used as the page title. */
  name: string;
  /** Short label for cards and menus. */
  short: string;
  /** Segments served, e.g. "HVAC • Plumbing". */
  segments: string[];
  headline: string;
  problem: string;
  /** Optional checklist shown under the hero (insurance only). */
  highlights?: string[];
  /** Optional statement band (insurance only). */
  statement?: { title: string; body: string };
  capabilities: Capability[];
  /** Closing band headline; defaults to "Your Business. Your Needs. Your Choice." */
  closing?: { title: string; body: string };
};

export const industries: Industry[] = [
  {
    slug: "insurance-agencies",
    name: "Insurance Agencies",
    short: "Insurance Agencies",
    segments: ["Auto", "Home", "Commercial"],
    headline:
      "Custom software built for insurance agencies that sell auto, home, and commercial coverage.",
    problem:
      "Streamline your agency, improve customer service, and stay ahead of renewals with custom software built for the insurance industry.",
    highlights: [
      "Streamline daily operations",
      "Keep customers and policies organized",
      "Improve service, retention, and growth",
    ],
    statement: {
      title: "Software built for the way your agency works.",
      body: "A custom solution that brings your leads, customers, policies, and communications together in one easy-to-use system. Designed to help your agency work more efficiently, serve customers faster, and grow your book of business.",
    },
    capabilities: [
      {
        title: "Lead Management",
        body: "Capture, organize, and track new prospects from quote to policy.",
      },
      {
        title: "Customer & Policy Records",
        body: "Keep customer information, policies, and coverage details in one place.",
      },
      {
        title: "Quote Requests",
        body: "Manage quote inquiries, track status, and follow up with ease.",
      },
      {
        title: "Renewal Reminders",
        body: "Automated alerts to keep policies current and customers informed.",
      },
      {
        title: "Document Management",
        body: "Securely store applications, IDs, policies, and important files.",
      },
      {
        title: "Employee Assignments",
        body: "Assign tasks, track activity, and keep your team aligned and productive.",
      },
      {
        title: "Automated Communications",
        body: "Send quotes, reminders, updates, and follow-ups via text, email, or both.",
      },
    ],
    closing: {
      title: "Your Agency. Your Needs. Your Choice.",
      body: "Select only the capabilities you need. Add more as your agency grows. It's a flexible, custom solution built around your business — not a one-size-fits-all system.",
    },
  },
  {
    slug: "home-services",
    name: "Home Services",
    short: "Home Services",
    segments: ["HVAC", "Plumbing", "Electrical", "Roofing"],
    headline: "Keep your technicians moving and your customers informed.",
    problem:
      "Missed calls, scattered job details and scheduling conflicts can cost valuable time.",
    capabilities: [
      { title: "Scheduling & Dispatch", body: "Assign technicians and organize appointments." },
      { title: "Estimates & Invoices", body: "Create quotes, track approvals and billing." },
      { title: "Customer Records", body: "Keep service history and contact details together." },
      { title: "Job Tracking", body: "Monitor progress and capture before-and-after photos." },
      { title: "Team Management", body: "Track hours, assignments and availability." },
      { title: "Automated Messages", body: "Send appointment updates and follow-up reminders." },
    ],
  },
  {
    slug: "construction",
    name: "Construction & Contracting",
    short: "Construction",
    segments: ["General contractors", "Specialty trades"],
    headline: "Keep projects, crews and costs connected.",
    problem:
      "Disconnected schedules, paperwork and change orders make it harder to stay on budget.",
    capabilities: [
      { title: "Project Tracking", body: "Monitor milestones, tasks and job progress." },
      { title: "Crew Scheduling", body: "Coordinate workers and subcontractors." },
      { title: "Job Costing", body: "Track labor, materials and project expenses." },
      { title: "Change Orders", body: "Record requests, approvals and revised scope." },
      { title: "Photo Documentation", body: "Organize site photos and daily logs." },
      {
        title: "Documents & Reporting",
        body: "Keep contracts, files and status reports accessible.",
      },
    ],
  },
  {
    slug: "auto-repair",
    name: "Auto Repair & Service",
    short: "Auto Repair",
    segments: ["Repair shops", "Service centers"],
    headline: "Spend less time on paperwork and more time servicing vehicles.",
    problem:
      "Missed approvals, parts delays and incomplete service records can slow down your shop.",
    capabilities: [
      { title: "Service Scheduling", body: "Manage appointments and shop capacity." },
      { title: "Vehicle Records", body: "Track customer vehicles and repair history." },
      { title: "Digital Estimates", body: "Send estimates and capture approvals." },
      { title: "Parts Management", body: "Track parts requests and inventory." },
      { title: "Work Orders", body: "Assign technicians and monitor repair status." },
      { title: "Service Reminders", body: "Follow up on maintenance and upcoming visits." },
    ],
  },
  {
    slug: "landscaping",
    name: "Landscaping & Outdoor Services",
    short: "Landscaping",
    segments: ["Lawn care", "Landscape design", "Maintenance"],
    headline: "Organize recurring work and keep crews on track.",
    problem:
      "Route changes, seasonal demand and scattered job notes can create unnecessary work.",
    capabilities: [
      { title: "Route Planning", body: "Organize daily stops and service areas." },
      { title: "Recurring Scheduling", body: "Manage weekly and seasonal services." },
      { title: "Crew Management", body: "Assign work and track employee hours." },
      { title: "Quotes & Billing", body: "Manage proposals and recurring invoices." },
      { title: "Property Records", body: "Store site notes, photos and service history." },
      { title: "Customer Updates", body: "Send arrival notices and service confirmations." },
    ],
  },
  {
    slug: "medical-offices",
    name: "Medical Offices & Healthcare",
    short: "Medical Offices",
    segments: ["Clinics", "Private practices", "Administrative teams"],
    headline: "Simplify administrative work so your team can focus on patients.",
    problem:
      "Scheduling gaps, manual intake and repetitive administrative tasks can burden staff.",
    capabilities: [
      {
        title: "Appointment Scheduling",
        body: "Coordinate appointments and staff availability.",
      },
      { title: "Patient Intake", body: "Streamline forms and administrative workflows." },
      {
        title: "Appointment Reminders",
        body: "Support appropriate, consent-based notifications.",
      },
      { title: "Staff Management", body: "Organize shifts and internal assignments." },
      { title: "Workflow Automation", body: "Route administrative tasks and follow-ups." },
      {
        title: "Access & Audit Controls",
        body: "Plan role-based access and audit trails around applicable privacy requirements.",
      },
    ],
  },
  {
    slug: "cabin-rentals",
    name: "Cabin Rentals & Hospitality",
    short: "Cabin Rentals",
    segments: ["Vacation rentals", "Property managers"],
    headline: "Keep properties guest-ready and operations organized.",
    problem:
      "Booking changes, cleaning coordination and maintenance requests can overwhelm disconnected systems.",
    capabilities: [
      { title: "Reservation Management", body: "Coordinate bookings and availability." },
      { title: "Housekeeping", body: "Assign turnovers and track readiness." },
      { title: "Maintenance Requests", body: "Log repairs, priorities and completion." },
      { title: "Guest Communication", body: "Send check-in details and timely updates." },
      { title: "Property Records", body: "Keep inspection photos and property notes." },
      { title: "Owner Reporting", body: "Summarize occupancy, expenses and activity." },
    ],
  },
  {
    slug: "and-more",
    name: "And More",
    short: "And More",
    segments: ["Any industry", "Any size"],
    headline: "Your business is unique. Your software should be too.",
    problem:
      "From a small team to a multi-location operation, start with the challenges that matter most to you.",
    capabilities: [
      { title: "Customer Management", body: "Organize leads, customers and follow-ups." },
      {
        title: "Employee Management",
        body: "Coordinate schedules, time and assignments.",
      },
      { title: "Workflow Automation", body: "Reduce repetitive work and manual handoffs." },
      { title: "Custom Dashboards", body: "See the information that matters to your business." },
      { title: "Connected Systems", body: "Explore integrations with tools you already use." },
      {
        title: "Flexible Development",
        body: "Start with what you need and add capabilities as you grow.",
      },
    ],
  },
];

export const featuredIndustry = industries[0];
export const otherIndustries = industries.slice(1);

/** Short descriptor under each card on the industries overview. */
export const industryCardNotes: Record<string, string> = {
  "home-services": "HVAC, plumbing, electrical, roofing",
  construction: "General contractors & specialty trades",
  "auto-repair": "Repair shops & service centers",
  landscaping: "Lawn care, design & maintenance",
  "medical-offices": "Clinics & private practices",
  "cabin-rentals": "Vacation rentals & property managers",
  "and-more": "Custom solutions for a wide range of businesses",
};

/** Notes under "Your Business. Your Needs. Your Choice." on the overview. */
export const choicePoints = [
  "Choose what fits your business",
  "Add capabilities as you grow",
  "A solution built around your goals",
];

export const closingDefault = {
  title: "Your Business. Your Needs. Your Choice.",
  body: "Custom software, not a one-size-fits-all system.",
};

/** Options for the consultation form's industry select. */
export const industryOptions = [
  ...industries.filter((i) => i.slug !== "and-more").map((i) => i.name),
  "Other",
];
