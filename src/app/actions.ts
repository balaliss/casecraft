"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { analyzeRepo, parseGitHubUrl } from "@/lib/github";
import { CASE_STUDY_SECTIONS } from "@/lib/constants/product";

export async function createCaseStudy(_prevState: { error?: string } | null, formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const url = formData.get("url") as string;
  if (!url) return { error: "GitHub URL is required" };

  const parsed = parseGitHubUrl(url);
  if (!parsed) return { error: "Invalid GitHub URL" };

  let analysis;
  try {
    analysis = await analyzeRepo(url, process.env.GITHUB_TOKEN);
  } catch (err) {
    return { error: err instanceof Error ? err.message : "Failed to fetch repo" };
  }

  const baseSlug = parsed.repo.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const slug = `${baseSlug}-${Date.now().toString(36)}`;

  const { data: study, error: studyError } = await supabase
    .from("case_studies")
    .insert({
      user_id: user.id,
      slug,
      title: analysis.suggestedTitle,
      github_url: url,
      github_data: analysis.repo as unknown as Record<string, unknown>,
      status: "draft",
    })
    .select("id")
    .single();

  if (studyError || !study) return { error: studyError?.message ?? "Failed to create case study" };

  const sections = CASE_STUDY_SECTIONS.map((s) => ({
    case_study_id: study.id,
    section_id: s.id,
    content: analysis.sectionStarters[s.id] ?? "",
  }));

  await supabase.from("case_study_sections").insert(sections);

  redirect(`/dashboard/case/${study.id}`);
}

export async function updateSection(caseStudyId: string, sectionId: string, content: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("case_study_sections")
    .update({ content })
    .eq("case_study_id", caseStudyId)
    .eq("section_id", sectionId);

  if (error) return { error: error.message };
  revalidatePath(`/dashboard/case/${caseStudyId}`);
  return { ok: true };
}

export async function updateTitle(caseStudyId: string, title: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("case_studies")
    .update({ title })
    .eq("id", caseStudyId)
    .eq("user_id", user.id);

  if (error) return { error: error.message };
  revalidatePath(`/dashboard/case/${caseStudyId}`);
  return { ok: true };
}

export async function publishCaseStudy(caseStudyId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("case_studies")
    .update({ status: "published", published_at: new Date().toISOString() })
    .eq("id", caseStudyId)
    .eq("user_id", user.id);

  if (error) return { error: error.message };
  revalidatePath(`/dashboard/case/${caseStudyId}`);
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function unpublishCaseStudy(caseStudyId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("case_studies")
    .update({ status: "draft", published_at: null })
    .eq("id", caseStudyId)
    .eq("user_id", user.id);

  if (error) return { error: error.message };
  revalidatePath(`/dashboard/case/${caseStudyId}`);
  revalidatePath("/dashboard");
  return { ok: true };
}

export async function deleteCaseStudy(caseStudyId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("case_studies")
    .delete()
    .eq("id", caseStudyId)
    .eq("user_id", user.id);

  if (error) return { error: error.message };
  revalidatePath("/dashboard");
  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
