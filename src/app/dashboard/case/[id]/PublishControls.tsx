"use client";

import { useTransition } from "react";
import Link from "next/link";
import { publishCaseStudy, unpublishCaseStudy, deleteCaseStudy } from "@/app/actions";

type Props = {
  caseStudyId: string;
  status: string;
  slug: string;
};

export default function PublishControls({ caseStudyId, status, slug }: Props) {
  const [isPending, startTransition] = useTransition();

  function handlePublish() {
    startTransition(async () => { await publishCaseStudy(caseStudyId); });
  }

  function handleUnpublish() {
    startTransition(async () => { await unpublishCaseStudy(caseStudyId); });
  }

  function handleDelete() {
    if (!confirm("Delete this case study? This cannot be undone.")) return;
    startTransition(async () => { await deleteCaseStudy(caseStudyId); });
  }

  return (
    <div className="flex shrink-0 flex-col items-end gap-2">
      {status === "published" ? (
        <>
          <Link
            href={`/case/${slug}`}
            target="_blank"
            className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 hover:bg-green-200"
          >
            Published — view ↗
          </Link>
          <button
            onClick={handleUnpublish}
            disabled={isPending}
            className="text-xs text-stone-400 hover:text-stone-700 disabled:opacity-50"
          >
            Unpublish
          </button>
        </>
      ) : (
        <button
          onClick={handlePublish}
          disabled={isPending}
          className="rounded-full bg-stone-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-50"
        >
          {isPending ? "Publishing…" : "Publish"}
        </button>
      )}
      <button
        onClick={handleDelete}
        disabled={isPending}
        className="text-xs text-red-400 hover:text-red-600 disabled:opacity-50"
      >
        Delete
      </button>
    </div>
  );
}
