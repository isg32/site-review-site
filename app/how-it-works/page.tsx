import type { Metadata } from "next";
import NavPill from "@/components/ui/NavPill";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "How it works — Reviewly",
  description: "Add your site, get a review link, collect real feedback on the live page.",
};

const steps = [
  {
    step: "01",
    title: "Add your site",
    body: "Sign up and paste your website's URL into your dashboard. No plugins, no code to install on your end.",
  },
  {
    step: "02",
    title: "Get a review link",
    body: "We generate a unique review link tied to your site — share it anywhere: email, socials, a QR code at an event.",
  },
  {
    step: "03",
    title: "Reviewers browse the real thing",
    body: "Opening the link full-screens your actual site in the browser. Reviewers click around it exactly as a real visitor would.",
  },
  {
    step: "04",
    title: "They rate and write from the notch",
    body: "A small floating notch lets them leave their name, a 1–5 star rating, and a written review — no account needed on their end.",
  },
  {
    step: "05",
    title: "You read everything from your dashboard",
    body: "Every review lands on your site's page in the dashboard, with an average rating so you can track feedback over time.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <NavPill />
      <main className="flex-1">
        <section className="mx-auto max-w-[1200px] px-6 pt-16 pb-8 sm:pt-24 sm:pb-12">
          <h1 className="font-ppmondwest text-[32px] sm:text-[40px] md:text-[54px] leading-[1.1] tracking-[-0.02em] text-graphite max-w-2xl">
            How Reviewly works
          </h1>
          <p className="mt-6 text-[16px] leading-[1.5] text-ash max-w-xl">
            From a website URL to real, star-rated feedback — here&rsquo;s the
            whole path, end to end.
          </p>
        </section>

        <section className="mx-auto max-w-[1200px] px-6 pb-16 sm:pb-24">
          <div className="flex flex-col gap-4 sm:gap-6">
            {steps.map((item) => (
              <Card key={item.step} className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-6">
                <span className="text-[13px] font-medium text-signal-blue sm:w-10 shrink-0">
                  {item.step}
                </span>
                <div>
                  <h2 className="font-ppmondwest text-[20px] sm:text-[22px] leading-[1.3] tracking-[-0.02em] text-graphite">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-[15px] leading-[1.5] text-ash">{item.body}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button href="/auth/sign-up" variant="primary">
              Get started →
            </Button>
            <Button href="/" variant="secondary">
              Back to home
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
