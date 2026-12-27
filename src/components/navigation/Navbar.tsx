"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utilities/cn";

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/skills", label: "Skills" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Hire me" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAdminRoute = pathname?.startsWith("/admin");
  const isDemoRoute = pathname?.startsWith("/demos");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (isAdminRoute || isDemoRoute) return null;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-[#C9D2B8]/50 bg-[#F5F1E8]/92 backdrop-blur-md"
          : "bg-[#F5F1E8]/85 backdrop-blur-xs"
      )}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left: MI Monogram + Clean Brand Mark */}
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 rounded-lg py-1 transition-opacity hover:opacity-85"
        >
          <img
            src="/branding/mi-logo.svg"
            alt="Muhammad Ibrahim logo"
            width={28}
            height={28}
            className="h-7 w-7 rounded-lg transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-serif text-lg font-bold tracking-tight text-[#343B2F]">
            MI.
          </span>
        </Link>

        {/* Right: Minimal Navigation Links (Work, Skills, Playground, Hire me) */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = pathname?.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "font-semibold text-[#343B2F]"
                    : "text-[#77786F] hover:text-[#343B2F]"
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-[#343B2F]"
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9D2B8] bg-[#FBF8F1] text-[#343B2F] transition-colors hover:bg-[#FFFFFF] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#C9D2B8]/60 bg-[#FBF8F1] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              <Link
                href="/"
                className={cn(
                  "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                  pathname === "/"
                    ? "bg-[#C9D2B8]/45 text-[#343B2F]"
                    : "text-[#292B27] hover:bg-[#F5F1E8]"
                )}
              >
                Home
              </Link>
              {NAV_LINKS.map((item) => {
                const isActive = pathname?.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#C9D2B8]/45 text-[#343B2F]"
                        : "text-[#292B27] hover:bg-[#F5F1E8]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
