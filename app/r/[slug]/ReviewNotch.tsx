"use client";

import { useActionState, useState } from "react";
import { submitReview } from "./actions";
import { Input, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import StarRating from "@/components/ui/StarRating";

export default function ReviewNotch({
  slug,
  siteName,
  siteUrl,
}: {
  slug: string;
  siteName: string;
  siteUrl: string;
}) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const boundAction = submitReview.bind(null, slug);
  const [state, formAction, pending] = useActionState(boundAction, undefined);

  return (
    <div className="fixed inset-x-0 bottom-4 sm:bottom-6 z-50 flex flex-col items-center gap-3 pointer-events-none px-4">
      {open && (
        <div className="pointer-events-auto w-full max-w-sm max-h-[75vh] overflow-y-auto rounded-2xl border border-twilight/20 bg-white/85 backdrop-blur-lg shadow-sm p-5 sm:p-6">
          {state?.success ? (
            <div className="text-center py-4">
              <p className="font-ppmondwest text-[18px] text-graphite">Thanks for the review!</p>
              <p className="text-[13px] text-ash mt-1">Your feedback has been recorded.</p>
              <Button variant="ghost" className="mt-4" onClick={() => setOpen(false)}>
                Close
              </Button>
            </div>
          ) : (
            <form action={formAction} className="flex flex-col gap-4">
              <div>
                <h2 className="font-ppmondwest text-[18px] text-graphite">Review {siteName}</h2>
                <p className="text-[13px] text-ash mt-0.5">
                  Trouble seeing the site above?{" "}
                  <a
                    href={siteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-signal-blue underline underline-offset-2"
                  >
                    Open it directly ↗
                  </a>
                </p>
              </div>
              <Input label="Your name" name="reviewerName" required autoComplete="name" />
              <div>
                <span className="text-[13px] font-medium text-charcoal">Rating</span>
                <input type="hidden" name="rating" value={rating} />
                <div className="mt-1.5">
                  <StarRating value={rating} onChange={setRating} />
                </div>
              </div>
              <Textarea label="Review" name="body" rows={3} required />
              {state?.error && <p className="text-[13px] text-red-600">{state.error}</p>}
              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" variant="filled" disabled={pending} className="flex-1">
                  {pending ? "Submitting…" : "Submit review"}
                </Button>
                <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="pointer-events-auto flex items-center gap-2 rounded-full border border-twilight bg-white/90 backdrop-blur-md px-5 py-3 shadow-sm text-[15px] font-medium text-graphite hover:bg-white"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#41a1cf" stroke="#41a1cf" strokeWidth="1.5">
          <path d="M12 2.5l2.9 6.28 6.9.62-5.2 4.66 1.55 6.94L12 17.6l-6.15 3.4 1.55-6.94-5.2-4.66 6.9-.62L12 2.5z" />
        </svg>
        {open ? "Close" : "Review this site"}
      </button>
    </div>
  );
}
