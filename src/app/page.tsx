import Link from "next/link";
import { CASE_STUDY_SECTIONS, FREEMIUM, PRODUCT } from "@/lib/constants/product";

export default function Home() {
  return (
    <div className="min-h-full bg-stone-50 text-stone-900">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-lg font-semibold tracking-tight">{PRODUCT.name}</span>
          <nav className="flex items-center gap-4 text-sm">
            <Link href="/dashboard" className="text-stone-600 hover:text-stone-900">
              Dashboard
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full bg-stone-900 px-4 py-2 font-medium text-white hover:bg-stone-700"
            >
              Get started
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-6 py-20">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-stone-500">
            For PM job seekers
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {PRODUCT.tagline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600">
            {PRODUCT.description} Paste a GitHub URL, get a structured case study draft, edit it,
            and publish a portfolio page you can share in outreach.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/dashboard"
              className="rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white hover:bg-stone-700"
            >
              Start a case study
            </Link>
            <Link
              href="/u/demo"
              className="rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-medium text-stone-700 hover:border-stone-400"
            >
              View demo portfolio
            </Link>
          </div>
        </section>

        <section className="border-t border-stone-200 bg-white">
          <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 sm:grid-cols-3">
            <div>
              <h2 className="font-semibold">GitHub-aware</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Analyze a repo to extract context for your case study — not generic resume fluff.
              </p>
            </div>
            <div>
              <h2 className="font-semibold">PM structure</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Guided sections built for how hiring managers evaluate PM work.
              </p>
            </div>
            <div>
              <h2 className="font-semibold">Shareable proof</h2>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                Publish a portfolio page and individual case study links for networking.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-stone-200">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-xl font-semibold">Case study sections</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {CASE_STUDY_SECTIONS.map((section) => (
                <li
                  key={section.id}
                  className="rounded-lg border border-stone-200 bg-white px-4 py-3"
                >
                  <p className="font-medium">{section.label}</p>
                  <p className="mt-1 text-sm text-stone-600">{section.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-stone-200 bg-white">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-xl font-semibold">Free to start</h2>
            <p className="mt-2 text-stone-600">
              {FREEMIUM.freeAiGenerationsPerProject} AI generations per project on the free tier.
              Upgrade when you hit the limit and want to keep refining.
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200">
        <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-stone-500">
          {PRODUCT.name} — portfolio MVP scaffold
        </div>
      </footer>
    </div>
  );
}
