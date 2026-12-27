"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ATELIER_CATEGORIES,
  ATELIER_PRODUCTS,
  type AtelierCategory,
  type AtelierProduct,
} from "@/data/atelier-nord-data";
import { cn } from "@/lib/utilities/cn";
import { useAtelierNordBag } from "./AtelierNordContext";
import { formatUsd } from "./AtelierNordShell";

const ROOM_HOTSPOTS = [
  {
    index: "01",
    role: "Dining Table",
    x: "50%",
    y: "62%",
    product: ATELIER_PRODUCTS[1],
  },
  {
    index: "02",
    role: "Credenza",
    x: "76%",
    y: "54%",
    product: ATELIER_PRODUCTS[3],
  },
  {
    index: "03",
    role: "Lounge Chair",
    x: "26%",
    y: "64%",
    product: ATELIER_PRODUCTS[0],
  },
];

const TYPEWRITER_PHRASES = [
  "solid European oak.",
  "kiln-dried Danish ash.",
  "unbleached Belgian flax.",
  "traditional mortise joinery.",
];

function TypewriterHeadline({ prefersReduced }: { prefersReduced: boolean | null }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(
    prefersReduced ? TYPEWRITER_PHRASES[0].length : 0
  );
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;

    const current = TYPEWRITER_PHRASES[phraseIndex];

    if (!isDeleting && charCount < current.length) {
      const t = setTimeout(() => setCharCount((c) => c + 1), 55);
      return () => clearTimeout(t);
    }

    if (!isDeleting && charCount === current.length) {
      const pause = setTimeout(() => setIsDeleting(true), 2200);
      return () => clearTimeout(pause);
    }

    if (isDeleting && charCount > 0) {
      const t = setTimeout(() => setCharCount((c) => c - 1), 30);
      return () => clearTimeout(t);
    }

    if (isDeleting && charCount === 0) {
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % TYPEWRITER_PHRASES.length);
    }
  }, [charCount, isDeleting, phraseIndex, prefersReduced]);

  const text = prefersReduced
    ? TYPEWRITER_PHRASES[0]
    : TYPEWRITER_PHRASES[phraseIndex].slice(0, charCount);

  return (
    <span className="inline">
      {text}
      {!prefersReduced && (
        <motion.span
          aria-hidden="true"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.85, repeat: Infinity, ease: "linear" }}
          className="ml-0.5 inline-block h-[0.9em] w-[2.5px] translate-y-[0.08em] bg-[#181818]"
        />
      )}
    </span>
  );
}

function WordWriteReveal({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            initial={{ y: "100%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "120px" }}
            transition={{
              duration: 0.5,
              delay: idx * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block"
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function AtelierNordHomeClient() {
  const prefersReduced = useReducedMotion();
  const { addItem } = useAtelierNordBag();

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  const [selectedCategory, setSelectedCategory] =
    useState<AtelierCategory>("All");
  const [selectedFinishes, setSelectedFinishes] = useState<
    Record<string, number>
  >({});
  const [addedId, setAddedId] = useState<string | null>(null);
  const [activeHotspot, setActiveHotspot] = useState<string>("01");

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "All") return ATELIER_PRODUCTS.slice(0, 6);
    return ATELIER_PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const selectedSpot =
    ROOM_HOTSPOTS.find((h) => h.index === activeHotspot) ?? ROOM_HOTSPOTS[0];

  function handleQuickAdd(product: AtelierProduct, finishIdx: number) {
    addItem(product, finishIdx, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId((prev) => (prev === product.id ? null : prev)), 1300);
  }

  return (
    <div>
      {/* 1. ARCHITECTURAL SPLIT HERO WITH STAGGERED ENTRANCE & SCROLL PARALLAX */}
      <section
        ref={heroRef}
        className="overflow-hidden border-b border-[#E7E5E0] bg-[#F6F5F2]"
      >
        <div className="mx-auto grid max-w-7xl items-center lg:grid-cols-12">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="px-4 py-14 sm:px-8 lg:col-span-5 lg:py-24"
          >
            <p className="text-xs font-medium text-[#6E6B65]">
              Copenhagen · Autumn / Winter
            </p>
            <h1 className="mt-4 text-4xl font-medium tracking-[-0.03em] text-[#181818] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              <WordWriteReveal text="Furniture built for quiet living." />
            </h1>
            <p className="mt-4 min-h-[1.6em] text-sm font-medium text-[#181818] sm:text-base">
              Handcrafted in <TypewriterHeadline prefersReduced={prefersReduced} />
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5E5B55]">
              Designed in Copenhagen with FSC-certified European timber and
              traditional joinery—made to gain character over decades.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={prefersReduced ? undefined : { y: -2 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                href="#collection"
                className="inline-flex items-center gap-2 bg-[#181818] px-6 py-3 text-xs font-medium text-white transition-colors hover:bg-[#333333]"
              >
                Shop Collection
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.a>
              <Link
                href="/demos/atelier-nord/craft"
                className="text-xs font-medium text-[#181818] underline underline-offset-4 hover:opacity-70"
              >
                Materials &amp; Craft
              </Link>
            </div>
          </motion.div>

          <div className="relative min-h-[360px] overflow-hidden bg-[#EAE7E0] lg:col-span-7 lg:min-h-[600px]">
            <motion.div
              initial={prefersReduced ? undefined : { scale: 1.07, opacity: 0.85 }}
              animate={prefersReduced ? undefined : { scale: 1.02, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={prefersReduced ? undefined : { y: heroImageY }}
              className="absolute inset-0"
            >
              <Image
                src="/images/demos/atelier-nord/hero-living.jpg"
                alt="Sunlit Scandinavian living room with solid oak lounge chair and cream sofa"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED GALLERY PRODUCT GRID */}
      <section id="collection" className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between gap-4 border-b border-[#E7E5E0] pb-6 sm:flex-row sm:items-end"
          >
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#181818] sm:text-3xl">
              <WordWriteReveal text="Collection" />
            </h2>

            <div
              role="tablist"
              aria-label="Filter collection"
              className="flex flex-wrap gap-5"
            >
              {ATELIER_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "relative pb-1.5 text-xs font-medium transition-colors",
                      active
                        ? "text-[#181818]"
                        : "text-[#6E6B65] hover:text-[#181818]"
                    )}
                  >
                    {category}
                    {active && (
                      <motion.span
                        layoutId="atelier-cat-underline"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#181818]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            layout
            className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleProducts.map((product, index) => {
                const finishIdx = selectedFinishes[product.id] ?? 0;
                const activeFinish =
                  product.finishes[finishIdx] ?? product.finishes[0];
                const isAdded = addedId === product.id;

                return (
                  <motion.article
                    key={product.id}
                    layout
                    initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
                    whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(index * 0.06, 0.25),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group flex flex-col"
                  >
                    <Link
                      href={`/demos/atelier-nord/products/${product.id}`}
                      className="relative aspect-[4/4] w-full overflow-hidden bg-[#F6F5F2]"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </Link>

                    <div className="mt-3.5 flex items-baseline justify-between gap-3">
                      <div>
                        <h3 className="text-base font-medium text-[#181818]">
                          <Link
                            href={`/demos/atelier-nord/products/${product.id}`}
                            className="hover:underline"
                          >
                            {product.name}
                          </Link>
                        </h3>
                        <p className="mt-0.5 text-xs text-[#6E6B65]">
                          {activeFinish.name}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-medium text-[#181818]">
                        {formatUsd(product.price)}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {product.finishes.map((f, idx) => (
                          <button
                            key={f.name}
                            type="button"
                            onClick={() =>
                              setSelectedFinishes((prev) => ({
                                ...prev,
                                [product.id]: idx,
                              }))
                            }
                            title={f.name}
                            aria-label={`Select ${f.name}`}
                            className={cn(
                              "h-3.5 w-3.5 rounded-full border transition-transform",
                              finishIdx === idx
                                ? "scale-120 border-[#181818]"
                                : "border-[#D6D3CD] hover:scale-110"
                            )}
                            style={{ backgroundColor: f.hex }}
                          />
                        ))}
                      </div>

                      <motion.button
                        whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                        type="button"
                        onClick={() => handleQuickAdd(product, finishIdx)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#181818] transition-opacity hover:opacity-70"
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Added
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" /> Add to Bag
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>

          <div className="mt-12 border-t border-[#E7E5E0] pt-8">
            <Link
              href="/demos/atelier-nord/collection"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#181818] underline underline-offset-4 hover:opacity-70"
            >
              View all 8 pieces
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SHOP THE ROOM WITH PULSING HOTSPOTS & CROSSFADE */}
      <section className="border-y border-[#E7E5E0] bg-[#F6F5F2]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          <div className="relative min-h-[380px] overflow-hidden lg:col-span-7 lg:min-h-[580px]">
            <Image
              src="/images/demos/atelier-nord/lookbook-dining.jpg"
              alt="Scandinavian dining room with solid ash table and credenza"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
            {ROOM_HOTSPOTS.map((spot) => {
              const isSelected = activeHotspot === spot.index;
              return (
                <div
                  key={spot.index}
                  style={{ left: spot.x, top: spot.y }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  {isSelected && !prefersReduced && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.7], opacity: [0.5, 0] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                      className="absolute inset-0 rounded-full bg-[#181818]"
                    />
                  )}
                  <motion.button
                    whileHover={prefersReduced ? undefined : { scale: 1.1 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.95 }}
                    type="button"
                    onClick={() => setActiveHotspot(spot.index)}
                    aria-label={`Select ${spot.product.name}`}
                    className={cn(
                      "relative flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-medium shadow-sm transition-colors",
                      isSelected
                        ? "border-[#181818] bg-[#181818] text-white"
                        : "border-[#181818]/25 bg-white text-[#181818]"
                    )}
                  >
                    {spot.index}
                  </motion.button>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#6E6B65]">In the Room</p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#181818] sm:text-3xl">
                <WordWriteReveal text="Copenhagen Dining Room" />
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5B55]">
                Click a numbered marker on the room scene to inspect the piece
                or add it directly to your bag.
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedSpot.product.id}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 8 }}
                  animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 flex items-center gap-4 border border-[#E7E5E0] bg-white p-4"
                >
                  <div className="relative h-20 w-20 shrink-0 bg-[#F6F5F2]">
                    <Image
                      src={selectedSpot.product.image}
                      alt={selectedSpot.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-[11px] text-[#6E6B65]">
                      {selectedSpot.index} · {selectedSpot.role}
                    </p>
                    <Link
                      href={`/demos/atelier-nord/products/${selectedSpot.product.id}`}
                      className="mt-0.5 block text-sm font-medium text-[#181818] hover:underline"
                    >
                      {selectedSpot.product.name}
                    </Link>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs font-medium">
                        {formatUsd(selectedSpot.product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(selectedSpot.product, 0)}
                        className="text-xs font-medium underline underline-offset-4"
                      >
                        + Add to Bag
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 divide-y divide-[#E7E5E0] border-y border-[#E7E5E0]">
              {ROOM_HOTSPOTS.map((entry) => (
                <button
                  key={entry.index}
                  type="button"
                  onClick={() => setActiveHotspot(entry.index)}
                  className={cn(
                    "flex w-full items-center justify-between py-3.5 text-left text-sm transition-colors",
                    activeHotspot === entry.index
                      ? "font-medium text-[#181818]"
                      : "text-[#5E5B55] hover:text-[#181818]"
                  )}
                >
                  <span>
                    <span className="mr-3 text-xs text-[#9E9B95]">
                      {entry.index}
                    </span>
                    {entry.product.name}
                  </span>
                  <span className="text-xs">
                    {formatUsd(entry.product.price)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CRAFTSMANSHIP & SHOWROOM WITH SCROLL REVEAL */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium text-[#6E6B65]">
              Materials &amp; Joinery
            </p>
            <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] text-[#181818] sm:text-3xl">
              <WordWriteReveal text="Kiln-dried European oak and unbleached Belgian flax." />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5E5B55]">
              Every frame is joined with traditional mortise-and-tenon
              construction and finished with breathable plant-based oil.
            </p>
            <div className="mt-6 flex gap-6 text-xs font-medium">
              <Link
                href="/demos/atelier-nord/craft"
                className="underline underline-offset-4 hover:opacity-70"
              >
                Read about our materials
              </Link>
              <Link
                href="/demos/atelier-nord/showroom"
                className="underline underline-offset-4 hover:opacity-70"
              >
                Visit Copenhagen Showroom
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[16/9] overflow-hidden bg-[#F6F5F2] lg:col-span-7"
          >
            <Image
              src="/images/demos/atelier-nord/craft-detail.jpg"
              alt="Close-up of solid oak mortise-and-tenon joinery and Belgian linen"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
