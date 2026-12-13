"use client";

import { useEffect } from "react";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary:", error);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="rounded-full border border-[#92775F]/40 bg-[#FBF8F1] px-4 py-1 text-xs font-semibold tracking-[0.16em] text-[#92775F] uppercase">
        Unexpected Issue
      </span>
      <h1 className="mt-6 font-serif text-3xl font-semibold text-[#343B2F] sm:text-4xl">
        Something didn&apos;t load as expected.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#77786F]">
        Please try refreshing this view. If the issue persists, you can return
        home or reach out via the contact page.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <PrimaryButton type="button" onClick={() => reset()}>
          Try Again
        </PrimaryButton>
        <SecondaryButton href="/">Return Home</SecondaryButton>
      </div>
    </section>
  );
}
