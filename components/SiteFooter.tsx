export default function SiteFooter() {
  return (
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
  );
}
