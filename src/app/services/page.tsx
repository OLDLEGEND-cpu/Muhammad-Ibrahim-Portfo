import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { ServiceCard } from "@/components/services/ServiceCard";
import { PrimaryButton, SectionHeading } from "@/components/ui/Buttons";
import { getVisibleServices } from "@/lib/data/portfolio-repository";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website development, e-commerce stores, business websites, landing pages, custom web applications, and UI/UX implementation by Muhammad Ibrahim.",
};

export default async function ServicesPage() {
  const { services } = await getVisibleServices();

  return (
    <section className="bg-[#F5F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Digital solutions built to help your business grow."
            description="Every engagement is tailored to your audience, brand personality, and technical requirements—from focused landing pages to full-stack web applications."
          />
        </Reveal>

        <StaggerContainer className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard service={service} />
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal className="mt-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#465441] p-8 text-[#FBF8F1] sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
                Not sure which service fits your project?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#C9D2B8] sm:text-base">
                Tell me what you&apos;re trying to achieve and I&apos;ll help
                recommend a clear, practical scope.
              </p>
            </div>
            <PrimaryButton
              href="/contact"
              className="shrink-0 bg-[#F5F1E8] text-[#343B2F] hover:bg-[#FFFFFF]"
            >
              Let&apos;s Talk
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PrimaryButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
