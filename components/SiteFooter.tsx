export default function SiteFooter() {
  return (
    <footer className="bg-paper border-t border-mist">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-20 md:py-28">
        <p className="font-ppmondwest text-[27px] sm:text-[32px] md:text-[40px] leading-[1.3] tracking-[-0.02em] text-graphite max-w-lg">
          Built for makers who want to know what real visitors think.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-ash">
          <span>Reviewly</span>
          <span>&copy; {new Date().getFullYear()}</span>
          <span>Built by isg32, with Claude</span>
        </div>
      </div>
    </footer>
  );
}
