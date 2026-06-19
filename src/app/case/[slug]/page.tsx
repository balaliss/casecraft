import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CASE_STUDY_SECTIONS } from "@/lib/constants/product";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: study } = await supabase
    .from("case_studies")
    .select("title")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  return { title: study?.title ?? "Case study" };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: study } = await supabase
    .from("case_studies")
    .select("*, user_profiles(username, display_name)")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!study) notFound();

  const { data: sections } = await supabase
    .from("case_study_sections")
    .select("section_id, content")
    .eq("case_study_id", study.id);

  const sectionMap = Object.fromEntries((sections ?? []).map((s) => [s.section_id, s.content]));

  const profile = Array.isArray(study.user_profiles)
    ? study.user_profiles[0]
    : study.user_profiles;

  return (
    <div className="min-h-full bg-white text-stone-900">
      <header className="border-b border-stone-200">
        <div className="mx-auto max-w-3xl px-6 py-12">
          {profile && (
            <Link
              href={`/u/${profile.username}`}
              className="text-sm text-stone-500 hover:text-stone-700"
            >
              ← {profile.display_name ?? profile.username}&apos;s portfolio
            </Link>
          )}
          <h1 className="mt-4 text-3xl font-semibold tracking-tight">{study.title}</h1>
          <a
            href={study.github_url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm text-stone-500 hover:text-stone-700"
          >
            {study.github_url} ↗
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        <article className="space-y-10">
          {CASE_STUDY_SECTIONS.map((section) => {
            const content = sectionMap[section.id];
            if (!content) return null;
            return (
              <section key={section.id}>
                <h2 className="text-lg font-semibold">{section.label}</h2>
                <p className="mt-3 leading-relaxed text-stone-700">{content}</p>
              </section>
            );
          })}
        </article>
      </main>

      <footer className="border-t border-stone-200">
        <div className="mx-auto max-w-3xl px-6 py-6 text-sm text-stone-400">
          Made with{" "}
          <Link href="/" className="hover:text-stone-700">
            Casecraft
          </Link>
        </div>
      </footer>
    </div>
  );
}
