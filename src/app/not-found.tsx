import { ArrowLeft } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="rounded-full border border-[#C9D2B8] bg-[#FBF8F1] px-4 py-1 text-xs font-semibold tracking-[0.16em] text-[#465441] uppercase">
        404 — Page Not Found
      </span>
      <h1 className="mt-6 font-serif text-4xl font-semibold text-[#343B2F] sm:text-5xl">
        This page seems to have wandered off.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-[#77786F]">
        The link you followed may be outdated, or the page may have moved.
        Let&apos;s get you back to the portfolio.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <PrimaryButton href="/">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </PrimaryButton>
        <SecondaryButton href="/work">Browse Selected Work</SecondaryButton>
      </div>
    </section>
  );
}
