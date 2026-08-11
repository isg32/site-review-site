import NavPill from "@/components/ui/NavPill";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <NavPill />

      <main className="flex-1 flex flex-col gap-20 sm:gap-28 md:gap-36 pb-20 sm:pb-28 md:pb-36">
        <section className="min-h-[75vh] flex items-center mx-auto max-w-[1200px] px-6 w-full">
          <div className="max-w-3xl">
            <h1 className="font-ppmondwest text-[32px] sm:text-[40px] md:text-[54px] leading-[1.1] tracking-[-0.02em] text-graphite">
              Put your site in front of real reviewers, live.
            </h1>
            <p className="mt-6 text-[16px] leading-[1.5] text-ash max-w-xl">
              Add your website&rsquo;s URL, get back a review link. Anyone who
              opens it sees your actual site, full screen, with a small notch
              to leave a star rating and a written review — no account
              required on their end.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/auth/sign-up" variant="primary">
                Get started →
              </Button>
              <Button href="/auth/sign-in" variant="secondary">
                Sign in
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 w-full">
          <div className="rounded-3xl bg-cerulean px-6 py-12 sm:px-8 sm:py-16 md:px-20 md:py-24 text-white">
            <p className="font-ppmondwest text-[22px] sm:text-[27px] md:text-[40px] leading-[1.1] tracking-[-0.02em] max-w-2xl">
              &ldquo;Reviewers see the real page, not a screenshot.&rdquo;
            </p>
            <p className="mt-4 text-[15px] text-white/80 max-w-md">
              Your site loads exactly as it is. Reviewers browse it and leave
              feedback from a small floating notch — no separate tool to
              learn.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 w-full">
          <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-ppmondwest text-[22px] sm:text-[27px] leading-[1.3] tracking-[-0.02em] text-graphite">
                Curious how it fits together?
              </h2>
              <p className="mt-1.5 text-[15px] leading-[1.5] text-ash max-w-md">
                From adding a URL to your first star rating — see the whole flow.
              </p>
            </div>
            <Button href="/how-it-works" variant="secondary" className="shrink-0">
              How it works →
            </Button>
          </Card>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
