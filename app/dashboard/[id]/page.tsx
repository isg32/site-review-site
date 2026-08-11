import { and, eq, desc } from "drizzle-orm";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getAuth } from "@/lib/auth/server";
import { db } from "@/db";
import { websites, reviews } from "@/db/schema";
import NavPill from "@/components/ui/NavPill";
import Card from "@/components/ui/Card";
import StarRating from "@/components/ui/StarRating";
import CopyLink from "@/components/CopyLink";

export const dynamic = "force-dynamic";

export default async function WebsiteDetailPage({
  params,
}: PageProps<"/dashboard/[id]">) {
  const { id } = await params;
  const { data: session } = await getAuth().getSession();
  if (!session?.user) redirect("/auth/sign-in");

  const [site] = await db
    .select()
    .from(websites)
    .where(and(eq(websites.id, id), eq(websites.ownerId, session.user.id)))
    .limit(1);

  if (!site) notFound();

  const siteReviews = await db
    .select()
    .from(reviews)
    .where(eq(reviews.websiteId, site.id))
    .orderBy(desc(reviews.createdAt));

  const avgRating =
    siteReviews.length > 0
      ? siteReviews.reduce((sum, r) => sum + r.rating, 0) / siteReviews.length
      : 0;

  return (
    <>
      <NavPill />
      <main className="flex-1 mx-auto w-full max-w-[1200px] px-4 sm:px-6 py-10 sm:py-16">
        <Link href="/dashboard" className="text-[13px] text-ash hover:text-graphite">
          ← All websites
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <h1 className="font-ppmondwest text-[26px] sm:text-[40px] leading-[1.1] tracking-[-0.02em] text-graphite">
              {site.name}
            </h1>
            <p className="text-[15px] text-ash mt-1 break-all">{site.url}</p>
          </div>
          <Card className="flex items-center gap-3 flex-wrap">
            <StarRating value={avgRating} readOnly />
            <span className="text-[15px] text-graphite font-medium">
              {avgRating.toFixed(1)}
            </span>
            <span className="text-[13px] text-ash">
              ({siteReviews.length} review{siteReviews.length === 1 ? "" : "s"})
            </span>
          </Card>
        </div>

        <div className="mt-4">
          <CopyLink path={`/r/${site.slug}`} />
        </div>

        <div className="mt-10 flex flex-col gap-4">
          {siteReviews.length === 0 ? (
            <p className="text-[15px] text-ash">No reviews yet. Share your review link to get started.</p>
          ) : (
            siteReviews.map((review) => (
              <Card key={review.id}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[15px] font-medium text-graphite truncate">{review.reviewerName}</p>
                  <StarRating value={review.rating} readOnly size={16} />
                </div>
                <p className="mt-2 text-[15px] leading-[1.5] text-charcoal">{review.body}</p>
                <p className="mt-2 text-[13px] text-ash">
                  {new Date(review.createdAt).toLocaleDateString()}
                </p>
              </Card>
            ))
          )}
        </div>
      </main>
    </>
  );
}
