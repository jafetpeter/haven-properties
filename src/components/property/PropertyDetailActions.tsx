"use client";

import { useState } from "react";
import { Bookmark, Check, Link2 } from "lucide-react";
import { useShortlist } from "@/context/ShortlistContext";

interface PropertyDetailActionsProps {
  slug: string;
  title: string;
}

export function PropertyDetailActions({
  slug,
  title,
}: PropertyDetailActionsProps) {
  const { isSaved, toggleSave } = useShortlist();
  const [copied, setCopied] = useState(false);
  const saved = isSaved(slug);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <button
        type="button"
        onClick={() => toggleSave(slug)}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${title} from shortlist` : `Save ${title} to shortlist`}
        className={`inline-flex min-h-[42px] items-center gap-2 border px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
          saved
            ? "border-ink bg-ink text-surface"
            : "border-hairline bg-surface text-ink hover:border-ink"
        }`}
      >
        <Bookmark
          className="h-3.5 w-3.5"
          strokeWidth={1.5}
          fill={saved ? "currentColor" : "none"}
          aria-hidden="true"
        />
        <span>{saved ? "Saved" : "Save"}</span>
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        className="inline-flex min-h-[42px] items-center gap-2 border border-hairline bg-surface px-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-status-success" strokeWidth={1.5} aria-hidden="true" />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Link2 className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            <span>Share</span>
          </>
        )}
      </button>
    </div>
  );
}
