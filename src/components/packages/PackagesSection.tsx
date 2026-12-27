import { ArrowRight, Check, Sparkles } from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import {
  PrimaryButton,
  SecondaryButton,
  SectionHeading,
} from "@/components/ui/Buttons";
import { PACKAGES, PACKAGES_NOTE } from "@/lib/site-config";
import { cn } from "@/lib/utilities/cn";

export function PackagesSection() {
  return (
    <section
      id="packages"
      className="border-b border-[#C9D2B8]/50 bg-[#FFFFFF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Packages"
            title="Clear starting options for every stage."
            description="Choose the scope that fits your business goals—from a focused social-selling catalogue to a custom web application."
          />
        </Reveal>

        <StaggerContainer className="mt-12 grid gap-7 lg:grid-cols-3">
          {PACKAGES.map((pkg) => {
            const contactHref = `/contact?package=${encodeURIComponent(pkg.name)}`;

            return (
              <StaggerItem key={pkg.id}>
                <div
                  className={cn(
                    "relative flex h-full flex-col justify-between rounded-3xl border p-7 transition-all duration-200 hover:-translate-y-1 sm:p-8",
                    pkg.popular
                      ? "border-[#465441] bg-[#FBF8F1] shadow-[0_20px_50px_-24px_rgba(52,59,47,0.22)]"
                      : "border-[#C9D2B8]/80 bg-[#FBF8F1]/60 shadow-2xs hover:border-[#899477]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-2xl font-semibold text-[#343B2F]">
                        {pkg.name}
                      </h3>
                      {pkg.popular && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#465441] px-3 py-1 text-[11px] font-semibold tracking-wide text-[#FBF8F1]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Most popular
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-sm text-[#77786F]">{pkg.audience}</p>

                    <div className="mt-6 border-y border-[#C9D2B8]/60 py-4">
                      <span className="block text-[11px] font-semibold tracking-[0.14em] text-[#92775F] uppercase">
                        Investment
                      </span>
                      <p className="mt-1 font-serif text-2xl font-semibold text-[#343B2F]">
                        {pkg.priceLabel}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {pkg.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-[#292B27]"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#465441]"
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    {pkg.popular ? (
                      <PrimaryButton href={contactHref} className="w-full">
                        Get started
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </PrimaryButton>
                    ) : (
                      <SecondaryButton href={contactHref} className="w-full">
                        Get started
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </SecondaryButton>
                    )}
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center text-sm text-[#77786F]">
            {PACKAGES_NOTE}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
