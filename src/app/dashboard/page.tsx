import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { FREEMIUM, PRODUCT } from "@/lib/constants/product";
import { signOut } from "@/app/actions";
import CreateCaseStudyForm from "./CreateCaseStudyForm";
import type { DbCaseStudy } from "@/lib/types/database";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const { data: studies } = await supabase
    .from("case_studies")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  const caseStudies: DbCaseStudy[] = studies ?? [];
  const publishedCount = caseStudies.filter((s) => s.status === "published").length;

  return (
    <div className="min-h-full bg-stone-50">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            {PRODUCT.name}
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-stone-500">{user.email}</span>
            <form action={signOut}>
              <button type="submit" className="text-sm text-stone-500 hover:text-stone-900">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Your case studies</h1>
          <span className="text-sm text-stone-500">
            {publishedCount}/{FREEMIUM.freePublishedCaseStudies} published (free tier)
          </span>
        </div>

        <CreateCaseStudyForm />

        {caseStudies.length > 0 && (
          <div className="mt-8">
            <h2 className="text-sm font-medium uppercase tracking-widest text-stone-500">
              All case studies
            </h2>
            <ul className="mt-4 space-y-3">
              {caseStudies.map((study) => (
                <li key={study.id}>
                  <Link
                    href={`/dashboard/case/${study.id}`}
                    className="flex items-center justify-between rounded-xl border border-stone-200 bg-white px-6 py-4 hover:border-stone-300"
                  >
                    <div>
                      <p className="font-medium">{study.title}</p>
                      <p className="mt-0.5 text-sm text-stone-500">{study.github_url}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          study.status === "published"
                            ? "bg-green-100 text-green-700"
                            : "bg-stone-100 text-stone-600"
                        }`}
                      >
                        {study.status}
                      </span>
                      <span className="text-sm text-stone-400">Edit →</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}
