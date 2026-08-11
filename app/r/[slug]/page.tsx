import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { websites } from "@/db/schema";
import ReviewNotch from "./ReviewNotch";

export const dynamic = "force-dynamic";

export default async function ReviewPage({ params }: PageProps<"/r/[slug]">) {
  const { slug } = await params;

  const [site] = await db
    .select()
    .from(websites)
    .where(eq(websites.slug, slug))
    .limit(1);

  if (!site) notFound();

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-parchment">
      <iframe
        src={site.url}
        title={site.name}
        className="h-full w-full border-0"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
        referrerPolicy="no-referrer"
      />
      <ReviewNotch slug={site.slug} siteName={site.name} siteUrl={site.url} />
    </div>
  );
}
