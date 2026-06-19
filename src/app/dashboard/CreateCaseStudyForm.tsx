"use client";

import { useActionState } from "react";
import { createCaseStudy } from "@/app/actions";
import { FREEMIUM } from "@/lib/constants/product";

type State = { error?: string } | null;

export default function CreateCaseStudyForm() {
  const [state, action, isPending] = useActionState<State, FormData>(createCaseStudy, null);

  return (
    <div className="mt-8 rounded-xl border border-dashed border-stone-300 bg-white p-8">
      <h2 className="font-medium">New case study</h2>
      <p className="mt-1 text-sm text-stone-600">
        Paste a public GitHub repo URL — we&apos;ll pull the data and scaffold your sections.
      </p>
      <form action={action} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="url"
          name="url"
          required
          placeholder="https://github.com/you/your-project"
          className="flex-1 rounded-lg border border-stone-300 px-4 py-2 text-sm outline-none focus:border-stone-500"
        />
        <button
          type="submit"
          disabled={isPending}
          className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
        >
          {isPending ? "Analyzing…" : "Analyze repo"}
        </button>
      </form>
      {state?.error && <p className="mt-3 text-sm text-red-600">{state.error}</p>}
      <p className="mt-3 text-xs text-stone-500">
        Free tier: {FREEMIUM.freeAiGenerationsPerProject} AI generations per project when AI is
        enabled.
      </p>
    </div>
  );
}
