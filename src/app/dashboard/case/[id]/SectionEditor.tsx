"use client";

import { useState, useTransition } from "react";
import { updateSection } from "@/app/actions";

type Props = {
  caseStudyId: string;
  sectionId: string;
  label: string;
  description: string;
  initialContent: string;
};

export default function SectionEditor({
  caseStudyId,
  sectionId,
  label,
  description,
  initialContent,
}: Props) {
  const [content, setContent] = useState(initialContent);
  const [saved, setSaved] = useState(true);
  const [isPending, startTransition] = useTransition();

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setContent(e.target.value);
    setSaved(false);
  }

  function handleSave() {
    startTransition(async () => {
      await updateSection(caseStudyId, sectionId, content);
      setSaved(true);
    });
  }

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-6">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="font-semibold">{label}</h2>
          <p className="mt-0.5 text-sm text-stone-500">{description}</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saved || isPending}
          className="shrink-0 rounded-lg border border-stone-300 px-3 py-1 text-xs font-medium text-stone-600 hover:border-stone-400 disabled:opacity-40"
        >
          {isPending ? "Saving…" : saved ? "Saved" : "Save"}
        </button>
      </div>
      <textarea
        value={content}
        onChange={handleChange}
        rows={5}
        placeholder={`Write your ${label.toLowerCase()} here…`}
        className="mt-4 w-full resize-y rounded-lg border border-stone-200 px-4 py-3 text-sm leading-relaxed text-stone-800 outline-none focus:border-stone-400"
      />
    </div>
  );
}
