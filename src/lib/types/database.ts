export type DbCaseStudy = {
  id: string;
  user_id: string;
  slug: string;
  title: string;
  github_url: string;
  github_data: Record<string, unknown> | null;
  status: "draft" | "published";
  ai_generations_used: number;
  created_at: string;
  updated_at: string;
  published_at: string | null;
};

export type DbCaseStudySection = {
  id: string;
  case_study_id: string;
  section_id: string;
  content: string;
  updated_at: string;
};

export type DbUserProfile = {
  id: string;
  username: string;
  display_name: string | null;
  headline: string | null;
  created_at: string;
};
