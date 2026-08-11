"use server";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { websites, reviews } from "@/db/schema";

export type SubmitReviewState = { error?: string; success?: boolean } | undefined;

export async function submitReview(
  slug: string,
  _prevState: SubmitReviewState,
  formData: FormData
): Promise<SubmitReviewState> {
  const reviewerName = String(formData.get("reviewerName") ?? "").trim();
  const rating = Number(formData.get("rating"));
  const body = String(formData.get("body") ?? "").trim();

  if (!reviewerName) return { error: "Let us know your name." };
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: "Pick a star rating." };
  }
  if (!body) return { error: "Write a short review." };

  const [site] = await db
    .select({ id: websites.id })
    .from(websites)
    .where(eq(websites.slug, slug))
    .limit(1);

  if (!site) return { error: "This review link is no longer valid." };

  await db.insert(reviews).values({
    websiteId: site.id,
    reviewerName,
    rating,
    body,
  });

  return { success: true };
}
