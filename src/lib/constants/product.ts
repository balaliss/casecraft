export const PRODUCT = {
  name: "Casecraft",
  tagline: "Turn projects into PM portfolio proof.",
  description:
    "AI-guided portfolio builder for PM job seekers. Analyze GitHub repos and publish interview-ready case studies.",
} as const;

export const FREEMIUM = {
  /** AI generations included per project on free tier */
  freeAiGenerationsPerProject: 3,
  /** Max published case studies on free tier */
  freePublishedCaseStudies: 1,
  paywallTrigger: "ai_limit_hit" as const,
} as const;

export const CASE_STUDY_SECTIONS = [
  { id: "problem", label: "Problem", description: "What user or business problem did this solve?" },
  { id: "users", label: "Users & context", description: "Who was affected and what was the situation?" },
  { id: "approach", label: "Approach", description: "How did you frame and tackle the problem?" },
  { id: "decisions", label: "Key decisions", description: "What tradeoffs did you make and why?" },
  { id: "metrics", label: "Metrics", description: "How did you measure success?" },
  { id: "outcomes", label: "Outcomes", description: "What changed as a result?" },
  { id: "learnings", label: "Learnings", description: "What would you do differently?" },
] as const;

export type CaseStudySectionId = (typeof CASE_STUDY_SECTIONS)[number]["id"];
