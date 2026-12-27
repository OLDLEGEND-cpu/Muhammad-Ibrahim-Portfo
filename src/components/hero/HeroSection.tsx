"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { DeveloperCharacterSvg } from "@/components/hero/DeveloperCharacterSvg";
import { WHATSAPP_URL } from "@/lib/site-config";
import type { PublicSiteSettings } from "@/types/database";

export function HeroSection({ settings }: { settings: PublicSiteSettings }) {
  // Subtle cursor parallax for the right-side composition
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const symbolsX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const symbolsY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const charX = useTransform(smoothX, [-1, 1], [-5, 5]);
  const charY = useTransform(smoothY, [-1, 1], [-4, 4]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.02,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#F5F1E8] pt-10 pb-0 sm:pt-14 lg:pt-16"
      style={{
        backgroundImage:
          "radial-gradient(rgba(137, 148, 119, 0.22) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }}
    >
      {/* Soft sage ambient glow in upper right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[34rem] w-[34rem] rounded-full bg-[#C9D2B8]/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT SIDE: Massive Name, Highlighted Headline, Description & CTAs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="min-w-0 pb-6 text-center lg:col-span-6 lg:pb-20 lg:text-left"
          >
            {/* Large Editorial Serif Name */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-[2.75rem] font-bold tracking-tight text-[#343B2F] leading-[0.94] sm:text-[5rem] lg:text-[5.75rem] xl:text-[6.5rem]"
            >
              <span className="block">Muhammad</span>
              <span className="block">Ibrahim</span>
            </motion.h1>

            {/* Supporting Serif Headline with Dark Olive Highlighted Phrase */}
            <motion.p
              variants={itemVariants}
              className="mt-7 font-serif text-xl font-medium leading-snug text-[#343B2F] sm:text-2xl lg:text-[1.42rem] xl:text-[1.52rem]"
            >
              I build websites that turn visitors into{" "}
              <span className="mx-0.5 inline-block rounded-lg bg-[#343B2F] px-3 py-0.5 font-semibold text-[#FBF8F1] shadow-2xs">
                paying clients.
              </span>
            </motion.p>

            {/* Short Supporting Description */}
            <motion.p
              variants={itemVariants}
              className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#77786F] sm:text-base lg:mx-0"
            >
              Websites, online stores and landing pages for businesses worldwide
              — clear prices, one-click WhatsApp orders, and a brand that looks
              as big as it really is.
            </motion.p>

            {/* Two Rounded Pill CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-[#92775F] px-7 py-3 text-sm font-semibold text-[#FBF8F1] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#343B2F] hover:shadow-md active:scale-[0.98]"
              >
                Start a project
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-[#343B2F]/35 bg-[#FBF8F1] px-7 py-3 text-sm font-semibold text-[#343B2F] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#343B2F] hover:bg-[#FFFFFF] active:scale-[0.98]"
              >
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Trust Line */}
            <motion.p
              variants={itemVariants}
              className="mt-5 text-xs font-medium tracking-wide text-[#77786F]"
            >
              Web Designer &amp; Developer · Working Worldwide · Next.js / React
            </motion.p>
          </motion.div>

          {/* RIGHT SIDE: Circular Sage Backdrop, Speech Bubble, Floating Symbols & Boyish Developer */}
          <div className="relative flex min-w-0 justify-center lg:col-span-6 lg:justify-end">
            <div className="relative flex w-full max-w-[19rem] items-end justify-center pt-10 sm:max-w-[29rem] lg:max-w-[31rem]">
              {/* Floating Speech-Bubble Greeting Badge at Top-Left of Circle */}
              <motion.div
                style={{ x: symbolsX, y: symbolsY }}
                className="absolute top-0 left-0 z-20 sm:top-2 sm:-left-4"
              >
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
                  transition={{
                    opacity: { duration: 0.55, delay: 0.25 },
                    scale: { duration: 0.55, delay: 0.25 },
                    y: {
                      duration: 4.2,
                      delay: 0.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#343B2F]/25 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#343B2F] shadow-[0_6px_18px_-6px_rgba(52,59,47,0.22)] sm:text-sm"
                >
                  <span>Hi, I&apos;m Muhammad Ibrahim!</span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: [0, 20, -10, 0], scale: [1, 1.2, 1] }}
                    transition={{
                      duration: 3.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="inline-block text-[#465441]"
                  >
                    ✦
                  </motion.span>
                </motion.div>
              </motion.div>

              {/* Circular Sage-Green Backdrop */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-hidden="true"
                className="absolute bottom-2 h-[17.5rem] w-[17.5rem] rounded-full bg-[#C9D2B8]/55 sm:h-[23.5rem] sm:w-[23.5rem] lg:h-[25.5rem] lg:w-[25.5rem]"
              />

              {/* Slowly Rotating Dashed Outer Ring */}
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1, rotate: 360 }}
                transition={{
                  opacity: { duration: 0.7, delay: 0.1 },
                  scale: { duration: 0.7, delay: 0.1 },
                  rotate: {
                    duration: 55,
                    repeat: Infinity,
                    ease: "linear",
                  },
                }}
                className="pointer-events-none absolute bottom-2 h-[17.5rem] w-[17.5rem] rounded-full border border-dashed border-[#899477]/75 sm:h-[23.5rem] sm:w-[23.5rem] lg:h-[25.5rem] lg:w-[25.5rem]"
              />

              {/* Floating Symbol: </> */}
              <motion.div
                aria-hidden="true"
                style={{ x: symbolsX, y: symbolsY }}
                className="absolute top-20 left-6 z-20 sm:top-24 sm:left-10"
              >
                <motion.span
                  animate={{ y: [0, -8, 0], rotate: [-3, 3, -3] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="inline-block font-mono text-xl font-semibold text-[#92775F] select-none sm:text-2xl"
                >
                  &lt;/&gt;
                </motion.span>
              </motion.div>

              {/* Floating Symbol: Sparkle Star */}
              <motion.div
                aria-hidden="true"
                style={{ x: symbolsX, y: symbolsY }}
                className="absolute top-20 right-10 z-20 sm:top-24 sm:right-14"
              >
                <motion.span
                  animate={{
                    y: [0, 7, 0],
                    rotate: [0, 18, 0],
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="inline-block text-xl text-[#899477] select-none sm:text-2xl"
                >
                  ✦
                </motion.span>
              </motion.div>

              {/* Floating Symbol: { } */}
              <motion.div
                aria-hidden="true"
                style={{ x: symbolsX, y: symbolsY }}
                className="absolute right-6 bottom-28 z-20 sm:right-10 sm:bottom-32"
              >
                <motion.span
                  animate={{ y: [0, -7, 0], rotate: [3, -3, 3] }}
                  transition={{
                    duration: 4.8,
                    delay: 0.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="inline-block font-mono text-xl font-semibold text-[#92775F] select-none sm:text-2xl"
                >
                  {"{ }"}
                </motion.span>
              </motion.div>

              {/* Boyish Male Developer Character Illustration */}
              <motion.div
                style={{ x: charX, y: charY }}
                className="relative z-10 w-[86%] max-w-[360px] sm:max-w-[400px]"
              >
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <DeveloperCharacterSvg className="h-auto w-full drop-shadow-[0_12px_24px_rgba(52,59,47,0.08)]" />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
