import NavPill from "@/components/ui/NavPill";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function Home() {
  return (
    <>
      <NavPill />

      <main className="flex-1">
        <section className="mx-auto max-w-[1200px] px-6 pt-16 pb-12 sm:pt-24 sm:pb-16 md:pt-32 md:pb-24">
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

        <section className="mx-auto max-w-[1200px] px-6 pb-12 sm:pb-16">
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

        <section id="how-it-works" className="mx-auto max-w-[1200px] px-6 py-12 sm:py-16 md:py-24">
          <h2 className="font-ppmondwest text-[22px] sm:text-[27px] md:text-[40px] leading-[1.1] tracking-[-0.02em] text-graphite mb-8 sm:mb-12">
            How it works
          </h2>
          <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Add your site",
                body: "Sign up and paste your website's URL into your dashboard.",
              },
              {
                step: "02",
                title: "Get a review link",
                body: "We generate a unique review link tied to your site.",
              },
              {
                step: "03",
                title: "Collect real reviews",
                body: "Share the link. Visitors browse your live site and leave a name, star rating, and review from the notch.",
              },
            ].map((item) => (
              <Card key={item.step} className="flex flex-col gap-3">
                <span className="text-[13px] font-medium text-signal-blue">
                  {item.step}
                </span>
                <h3 className="font-ppmondwest text-[22px] sm:text-[27px] leading-[1.3] tracking-[-0.02em] text-graphite">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.5] text-ash">{item.body}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-paper border-t border-mist">
        <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-16">
          <p className="font-ppmondwest text-[22px] sm:text-[27px] leading-[1.3] tracking-[-0.02em] text-graphite max-w-lg">
            Built for makers who want to know what real visitors think.
          </p>
          <div className="mt-8 flex gap-6 text-[13px] text-ash">
            <span>Reviewly</span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
