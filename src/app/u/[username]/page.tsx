import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type PageProps = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { username } = await params;
  return { title: `${username} — Portfolio` };
}

export default async function PortfolioPage({ params }: PageProps) {
  const { username } = await params;
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("user_profiles")
    .select("*")
    .eq("username", username)
    .single();

  if (!profile) notFound();

  const { data: studies } = await supabase
    .from("case_studies")
    .select("id, slug, title, github_url, published_at")
    .eq("user_id", profile.id)
    .eq("status", "published")
    .order("published_at", { ascending: false });

  const published = studies ?? [];

  return (
    <div className="min-h-full bg-white text-stone-900">
      <header className="border-b border-stone-200">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <Link href="/" className="text-sm text-stone-400 hover:text-stone-700">
            Casecraft
          </Link>
          <p className="mt-4 text-sm text-stone-500">Portfolio</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            {profile.display_name ?? username}
          </h1>
          {profile.headline && <p className="mt-2 text-stone-600">{profile.headline}</p>}
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-12">
        {published.length === 0 ? (
          <p className="text-stone-500">No published case studies yet.</p>
        ) : (
          <>
            <h2 className="text-sm font-medium uppercase tracking-widest text-stone-500">
              Case studies
            </h2>
            <ul className="mt-6 divide-y divide-stone-200">
              {published.map((study) => (
                <li key={study.id} className="py-6">
                  <Link href={`/case/${study.slug}`} className="group block">
                    <h3 className="text-xl font-medium group-hover:text-stone-600">
                      {study.title}
                    </h3>
                    <p className="mt-1 text-sm text-stone-500">{study.github_url}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </div>
  );
}
