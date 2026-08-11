"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "./Button";

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function NavPill() {
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-4 z-40 flex justify-center px-4">
      <div className="relative">
        <nav className="flex items-center gap-2 sm:gap-5 rounded-full border border-twilight/80 bg-white/70 backdrop-blur-md px-3.5 sm:px-5 py-2 sm:py-2.5 shadow-sm max-w-full">
          <Link
            href="/"
            className="font-serif-display font-ppmondwest text-[16px] text-graphite shrink-0"
            onClick={() => setOpen(false)}
          >
            Reviewly
          </Link>

          <Link
            href="/how-it-works"
            className="hidden sm:inline text-[14px] font-medium text-charcoal hover:text-graphite"
          >
            How it works
          </Link>
          <Link
            href="/dashboard"
            className="hidden sm:inline text-[14px] font-medium text-charcoal hover:text-graphite"
          >
            Dashboard
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="sm:hidden flex items-center gap-1 text-[13px] font-medium text-charcoal hover:text-graphite shrink-0"
          >
            Menu
            <ChevronDown open={open} />
          </button>

          <Button href="/auth/sign-up" size="md" className="hidden sm:inline-flex shrink-0 whitespace-nowrap">
            Get started
          </Button>
          <Button
            href="/auth/sign-up"
            size="sm"
            className="sm:hidden shrink-0 whitespace-nowrap"
            onClick={() => setOpen(false)}
          >
            Get started
          </Button>
        </nav>

        {open && (
          <>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 sm:hidden cursor-default"
            />
            <div className="absolute left-1/2 top-full z-50 mt-2 w-44 -translate-x-1/2 rounded-2xl border border-mist bg-white shadow-subtle p-2 sm:hidden">
              <Link
                href="/how-it-works"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[14px] font-medium text-charcoal hover:bg-linen hover:text-graphite"
              >
                How it works
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[14px] font-medium text-charcoal hover:bg-linen hover:text-graphite"
              >
                Dashboard
              </Link>
              <Link
                href="/auth/sign-in"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[14px] font-medium text-charcoal hover:bg-linen hover:text-graphite"
              >
                Sign in
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
