import Link from "next/link";
import Button from "./Button";

export default function NavPill() {
  return (
    <div className="sticky top-4 z-40 flex justify-center px-4">
      <nav className="flex items-center gap-3 sm:gap-6 rounded-full border border-twilight/80 bg-white/70 backdrop-blur-md px-4 sm:px-5 py-2.5 shadow-sm max-w-full">
        <Link href="/" className="font-serif-display font-ppmondwest text-[18px] text-graphite shrink-0">
          Reviewly
        </Link>
        <Link
          href="/#how-it-works"
          className="hidden sm:inline text-[15px] font-medium text-charcoal hover:text-graphite"
        >
          How it works
        </Link>
        <Link
          href="/dashboard"
          className="hidden sm:inline text-[15px] font-medium text-charcoal hover:text-graphite"
        >
          Dashboard
        </Link>
        <Button href="/auth/sign-up" variant="primary" className="shrink-0 whitespace-nowrap">
          Get started
        </Button>
      </nav>
    </div>
  );
}
