// "Our Approach" — copy from the Next Higher Solutions about-page mockup.

export type Phase = {
  id: string;
  index: string; // zero-padded "01".."04"
  title: string;
  claim: string;
};

export const phases: Phase[] = [
  {
    id: "discover",
    index: "01",
    title: "Discover",
    claim: "Understand your goals and challenges.",
  },
  {
    id: "design",
    index: "02",
    title: "Design",
    claim: "Create a solution, tailored to your business.",
  },
  {
    id: "develop",
    index: "03",
    title: "Develop",
    claim: "Build, test, and refine with your input.",
  },
  {
    id: "deliver",
    index: "04",
    title: "Deliver",
    claim: "Launch with support and room to grow.",
  },
];
