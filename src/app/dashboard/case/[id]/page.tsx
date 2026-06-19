import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CASE_STUDY_SECTIONS, PRODUCT } from "@/lib/constants/product";
import SectionEditor from "./SectionEditor";
import PublishControls from "./PublishControls";

export const metadata = { title: "Edit case study" };

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function CaseStudyEditorPage({ params }: PageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: study } = await supabase
    .from("case_studies")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!study) notFound();

  const { data: sections } = await supabase
    .from("case_study_sections")
    .select("*")
    .eq("case_study_id", id);

  const sectionMap = Object.fromEntries((sections ?? []).map((s) => [s.section_id, s.content]));

  return (
    <div className="min-h-full bg-stone-50">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link href="/dashboard" className="text-sm text-stone-500 hover:text-stone-900">
            ← Dashboard
          </Link>
          <Link href="/" className="font-semibold tracking-tight">
            {PRODUCT.name}
          </Link>
          <div className="w-24" />
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-2xl font-semibold">{study.title}</h1>
            <a
              href={study.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-sm text-stone-500 hover:text-stone-700"
            >
              {study.github_url} ↗
            </a>
          </div>
          <PublishControls caseStudyId={id} status={study.status} slug={study.slug} />
        </div>

        <div className="mt-10 space-y-8">
          {CASE_STUDY_SECTIONS.map((section) => (
            <SectionEditor
              key={section.id}
              caseStudyId={id}
              sectionId={section.id}
              label={section.label}
              description={section.description}
              initialContent={sectionMap[section.id] ?? ""}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
