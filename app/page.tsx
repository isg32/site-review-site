import NavPill from "@/components/ui/NavPill";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <NavPill />

      <main className="flex-1 flex flex-col gap-24 sm:gap-32 md:gap-40 pb-24 sm:pb-32 md:pb-40">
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
          <h2 className="font-ppmondwest text-[24px] sm:text-[27px] md:text-[40px] leading-[1.1] tracking-[-0.02em] text-graphite max-w-2xl">
            What Reviewly actually is
          </h2>
          <p className="mt-5 sm:mt-6 text-[16px] leading-[1.5] text-ash max-w-2xl">
            It&rsquo;s a way to turn any website into something people can
            react to. You give us a URL, we give you back a link. Anyone who
            opens that link sees your real site — full screen, exactly as
            built, not a screenshot or a mockup — with a small floating
            notch they can tap to rate it and say what they think, right on
            top of the page they&rsquo;re looking at.
          </p>

          <div className="mt-10 sm:mt-12 grid gap-4 sm:gap-6 md:grid-cols-3">
            <Card className="flex flex-col gap-3">
              <h3 className="font-ppmondwest text-[20px] sm:text-[22px] leading-[1.3] tracking-[-0.02em] text-graphite">
                See the real thing
              </h3>
              <p className="text-[15px] leading-[1.5] text-ash">
                Feedback comes from people actually browsing your live site,
                not a static image of it — so it reflects how it truly looks
                and behaves.
              </p>
            </Card>
            <Card className="flex flex-col gap-3">
              <h3 className="font-ppmondwest text-[20px] sm:text-[22px] leading-[1.3] tracking-[-0.02em] text-graphite">
                Zero friction to review
              </h3>
              <p className="text-[15px] leading-[1.5] text-ash">
                No account, no login for reviewers — just a name, a star
                rating, and a few words. Fewer steps means more people
                actually finish.
              </p>
            </Card>
            <Card className="flex flex-col gap-3">
              <h3 className="font-ppmondwest text-[20px] sm:text-[22px] leading-[1.3] tracking-[-0.02em] text-graphite">
                One link, share anywhere
              </h3>
              <p className="text-[15px] leading-[1.5] text-ash">
                Drop it in an email, a Slack channel, a QR code at an event —
                every review comes back to the same dashboard, automatically.
              </p>
            </Card>
          </div>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 w-full">
          <div className="rounded-3xl bg-cerulean px-6 py-14 sm:px-8 sm:py-20 md:px-20 md:py-28 text-white">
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
