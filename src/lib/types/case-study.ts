import type { CaseStudySectionId } from "@/lib/constants/product";

export type CaseStudyStatus = "draft" | "published";

export type CaseStudySection = {
  id: CaseStudySectionId;
  content: string;
};

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  githubUrl: string;
  status: CaseStudyStatus;
  sections: CaseStudySection[];
  aiGenerationsUsed: number;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
};

export type Portfolio = {
  username: string;
  displayName: string;
  headline: string;
  caseStudies: CaseStudy[];
};

export type GitHubAnalysisResult = {
  repoName: string;
  description: string;
  languages: string[];
  readmeSummary: string;
  suggestedTitle: string;
  sectionDrafts: Partial<Record<CaseStudySectionId, string>>;
};
