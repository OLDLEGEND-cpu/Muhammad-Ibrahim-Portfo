import {
  ArrowUpRight,
  Facebook,
  Linkedin,
  Lock,
  MessageCircle,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { FACEBOOK_URL, WHATSAPP_URL } from "@/lib/site-config";
import type { PublicSiteSettings } from "@/types/database";

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Footer({ settings }: { settings: PublicSiteSettings }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#465441]/30 bg-[#343B2F] text-[#F5F1E8]">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/branding/mi-logo.svg"
                alt="Muhammad Ibrahim logo"
                width={42}
                height={42}
                className="h-10.5 w-10.5 rounded-xl border border-[#C9D2B8]/30"
              />
              <div>
                <p className="font-serif text-lg font-semibold text-[#FBF8F1]">
                  Muhammad Ibrahim
                </p>
                <p className="text-xs tracking-wider text-[#C9D2B8] uppercase">
                  Web Developer & Digital Creator
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#C9D2B8]/85">
              Crafting modern websites, e-commerce experiences, and custom web
              applications with clean code and warm editorial design.
            </p>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#F5F1E8] px-5 py-2.5 text-sm font-semibold text-[#343B2F] transition-colors hover:bg-[#FFFFFF]"
              >
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.15em] text-[#C9D2B8] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#F5F1E8]/85 transition-colors hover:text-[#FFFFFF]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Column (Only shows approved/provided links) */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.15em] text-[#C9D2B8] uppercase">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F1E8]/85">
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  Project Inquiry Form
                </Link>
              </li>
              {settings.github_url && (
                <li>
                  <a
                    href={settings.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#FFFFFF]"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              )}
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#FFFFFF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C9D2B8]" aria-hidden="true" />
                  WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#FFFFFF]"
                >
                  <Facebook className="h-4 w-4 text-[#C9D2B8]" aria-hidden="true" />
                  Facebook
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              {settings.show_linkedin && settings.linkedin_url && (
                <li>
                  <a
                    href={settings.linkedin_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#FFFFFF]"
                  >
                    <Linkedin className="h-4 w-4 text-[#C9D2B8]" aria-hidden="true" />
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
              {settings.show_phone && settings.phone && (
                <li>
                  <a
                    href={`tel:${settings.phone}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#FFFFFF]"
                  >
                    <Phone className="h-4 w-4 text-[#C9D2B8]" aria-hidden="true" />
                    {settings.phone}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#C9D2B8]/20 pt-8 text-xs text-[#C9D2B8]/75 sm:flex-row sm:items-center">
          <p>
            © {currentYear} Muhammad Ibrahim — Web Designer &amp; Developer.
            Working worldwide.
          </p>
          <div className="flex items-center gap-5">
            <span>Built with Next.js & TypeScript</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-[#C9D2B8]/70 transition-colors hover:text-[#FBF8F1]"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
