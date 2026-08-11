import { eq, avg, count } from "drizzle-orm";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/auth/server";
import { db } from "@/db";
import { websites, reviews } from "@/db/schema";
import NavPill from "@/components/ui/NavPill";
import Card from "@/components/ui/Card";
import StarRating from "@/components/ui/StarRating";
import CopyLink from "@/components/CopyLink";
import AddWebsiteForm from "./AddWebsiteForm";
import { signOutAction } from "./actions";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const { data: session } = await getAuth().getSession();
  if (!session?.user) redirect("/auth/sign-in");

  const sites = await db
    .select({
      id: websites.id,
      name: websites.name,
      url: websites.url,
      slug: websites.slug,
      avgRating: avg(reviews.rating),
      reviewCount: count(reviews.id),
    })
    .from(websites)
    .leftJoin(reviews, eq(reviews.websiteId, websites.id))
    .where(eq(websites.ownerId, session.user.id))
    .groupBy(websites.id)
    .orderBy(websites.createdAt);

  return (
    <>
      <NavPill />
      <main className="flex-1 mx-auto w-full max-w-[1200px] px-4 sm:px-6 py-10 sm:py-16">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-8 sm:mb-10">
          <div className="min-w-0">
            <h1 className="font-ppmondwest text-[28px] sm:text-[40px] leading-[1.1] tracking-[-0.02em] text-graphite">
              Your websites
            </h1>
            <p className="text-[15px] text-ash mt-2 truncate">
              Signed in as {session.user.name ?? session.user.email}
            </p>
          </div>
          <form action={signOutAction}>
            <button type="submit" className="text-[13px] text-ash hover:text-graphite underline-offset-4 hover:underline">
              Sign out
            </button>
          </form>
        </div>

        <Card className="mb-8 sm:mb-10">
          <AddWebsiteForm />
        </Card>

        {sites.length === 0 ? (
          <p className="text-[15px] text-ash">
            You haven&rsquo;t added a website yet. Add one above to get your first review link.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {sites.map((site) => {
              const avg = site.avgRating ? Number(site.avgRating) : 0;
              return (
                <Card key={site.id} className="flex flex-col gap-3 min-w-0">
                  <div className="min-w-0">
                    <Link
                      href={`/dashboard/${site.id}`}
                      className="font-ppmondwest text-[18px] text-graphite hover:text-signal-blue"
                    >
                      {site.name}
                    </Link>
                    <p className="text-[13px] text-ash truncate">{site.url}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StarRating value={avg} readOnly size={16} />
                    <span className="text-[13px] text-ash">
                      {site.reviewCount} review{site.reviewCount === 1 ? "" : "s"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-mist">
                    <CopyLink path={`/r/${site.slug}`} />
                    <Link
                      href={`/dashboard/${site.id}`}
                      className="text-[13px] text-charcoal hover:text-graphite"
                    >
                      View reviews →
                    </Link>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </>
  );
}
