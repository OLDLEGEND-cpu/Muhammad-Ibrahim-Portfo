import { Quote } from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { SectionHeading } from "@/components/ui/Buttons";
import { TESTIMONIALS } from "@/lib/site-config";

export function TestimonialsSection() {
  // Renders nothing until real client quotes are added in src/lib/site-config.ts
  if (TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-[#C9D2B8]/50 bg-[#FBF8F1] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Client Feedback"
            title="Trusted by businesses I've worked with."
          />
        </Reveal>

        <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={`${item.name}-${item.business}`}>
              <blockquote className="flex h-full flex-col justify-between rounded-3xl border border-[#C9D2B8]/70 bg-[#FFFFFF] p-7">
                <div>
                  <Quote
                    className="h-6 w-6 text-[#92775F]/70"
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-sm leading-relaxed text-[#292B27] sm:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-6 border-t border-[#F5F1E8] pt-4">
                  <p className="font-serif text-base font-semibold text-[#343B2F]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#77786F]">
                    {item.role} · {item.business}
                  </p>
                </footer>
              </blockquote>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
