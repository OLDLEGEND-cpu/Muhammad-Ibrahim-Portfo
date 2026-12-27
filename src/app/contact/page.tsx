import type { Metadata } from "next";
import {
  ArrowUpRight,
  CheckCircle2,
  Facebook,
  Linkedin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/ui/Buttons";
import { getPublicSiteSettings } from "@/lib/data/portfolio-repository";
import { FACEBOOK_URL, WHATSAPP_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project inquiry with Muhammad Ibrahim for website development, e-commerce storefronts, or custom web applications.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; package?: string }>;
}) {
  const [{ service, package: pkg }, settings] = await Promise.all([
    searchParams,
    getPublicSiteSettings(),
  ]);
  const initialSelection = pkg || service;

  return (
    <section className="bg-[#F5F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Collaboration Intro */}
          <Reveal className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get in Touch"
              title="Let's build something thoughtful together."
              description="Share your project goals, timeline, and any inspiration you have in mind. Every inquiry is reviewed personally."
            />

            <div className="mt-8 space-y-4 rounded-3xl border border-[#C9D2B8]/70 bg-[#FBF8F1] p-6">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#465441] uppercase">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                {settings.availability_status}
              </div>

              <ul className="space-y-3 border-t border-[#C9D2B8]/50 pt-4 text-sm text-[#292B27]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#465441]"
                    aria-hidden="true"
                  />
                  <span>Clear project scope &amp; transparent communication</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#465441]"
                    aria-hidden="true"
                  />
                  <span>Responsive across desktop, tablet, and mobile</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#465441]"
                    aria-hidden="true"
                  />
                  <span>Built with modern, maintainable web standards</span>
                </li>
              </ul>

              {/* Conditionally render LinkedIn / Phone ONLY when real values are approved */}
              {(settings.show_linkedin && settings.linkedin_url) ||
              (settings.show_phone && settings.phone) ||
              settings.github_url ? (
                <div className="border-t border-[#C9D2B8]/50 pt-5">
                  <p className="text-xs font-semibold tracking-wider text-[#77786F] uppercase">
                    Direct Connect
                  </p>
                  <div className="mt-3 grid gap-2.5">
                    {settings.show_phone && settings.phone && (
                      <a
                        href={`tel:${settings.phone}`}
                        className="group flex items-center justify-between rounded-2xl border border-[#C9D2B8] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#343B2F] transition-all hover:border-[#465441] hover:shadow-xs"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5F1E8] text-[#465441]">
                            <Phone className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-[11px] font-semibold text-[#77786F] uppercase">
                              Phone
                            </span>
                            <span className="font-semibold text-[#343B2F]">
                              {settings.phone}
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#77786F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                    {settings.show_linkedin && settings.linkedin_url && (
                      <a
                        href={settings.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-2xl border border-[#C9D2B8] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#343B2F] transition-all hover:border-[#465441] hover:shadow-xs"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5F1E8] text-[#465441]">
                            <Linkedin className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span>
                            <span className="block text-[11px] font-semibold text-[#77786F] uppercase">
                              LinkedIn
                            </span>
                            <span className="font-semibold text-[#343B2F]">
                              Muhammad Ibrahim
                            </span>
                          </span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#77786F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    )}
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-[#C9D2B8] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#343B2F] transition-all hover:border-[#465441] hover:shadow-xs"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5F1E8] text-[#465441]">
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-[11px] font-semibold text-[#77786F] uppercase">
                            WhatsApp
                          </span>
                          <span className="font-semibold text-[#343B2F]">
                            Chat on WhatsApp
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#77786F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <a
                      href={FACEBOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-[#C9D2B8] bg-[#FFFFFF] px-4 py-3 text-sm font-medium text-[#343B2F] transition-all hover:border-[#465441] hover:shadow-xs"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5F1E8] text-[#465441]">
                          <Facebook className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block text-[11px] font-semibold text-[#77786F] uppercase">
                            Facebook
                          </span>
                          <span className="font-semibold text-[#343B2F]">
                            Muhammad Ibrahim
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#77786F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    {settings.github_url && (
                      <a
                        href={settings.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-1 pt-1 text-sm font-medium text-[#343B2F] hover:text-[#465441]"
                      >
                        GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </Reveal>

          {/* Right Column: Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm initialService={initialSelection} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
