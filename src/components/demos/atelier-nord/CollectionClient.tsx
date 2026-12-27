"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Plus, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ATELIER_CATEGORIES,
  ATELIER_PRODUCTS,
  type AtelierCategory,
  type AtelierProduct,
} from "@/data/atelier-nord-data";
import { cn } from "@/lib/utilities/cn";
import { useAtelierNordBag } from "./AtelierNordContext";
import { formatUsd } from "./AtelierNordShell";

const MATERIAL_FILTERS = ["All Materials", "Oak", "Ash", "Linen", "Bouclé", "Stoneware"] as const;
type SortOption = "featured" | "price-asc" | "price-desc";

export function CollectionClient() {
  const prefersReduced = useReducedMotion();
  const { addItem } = useAtelierNordBag();
  const [selectedCategory, setSelectedCategory] = useState<AtelierCategory>("All");
  const [selectedMaterial, setSelectedMaterial] = useState<string>("All Materials");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [addedId, setAddedId] = useState<string | null>(null);

  function handleQuickAdd(product: AtelierProduct) {
    addItem(product, 0, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId((prev) => (prev === product.id ? null : prev)), 1300);
  }

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ATELIER_PRODUCTS.filter((p) => {
      const catOk = selectedCategory === "All" || p.category === selectedCategory;
      const matOk =
        selectedMaterial === "All Materials" ||
        p.materials.toLowerCase().includes(selectedMaterial.toLowerCase()) ||
        p.subtitle.toLowerCase().includes(selectedMaterial.toLowerCase());
      const searchOk =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q);
      return catOk && matOk && searchOk;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [selectedCategory, selectedMaterial, searchQuery, sortBy]);

  return (
    <section className="bg-[#F5F1E8] py-16 text-[#1D1B18] sm:py-24">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="border-b border-[#D8D1C5] pb-10">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E755B] uppercase">
            Complete Archive
          </p>
          <h1 className="mt-2 tracking-[-0.02em] text-4xl font-medium text-[#1D1B18] sm:text-5xl">
            The Collection
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C574F]">
            Explore all handcrafted seating, architectural tables, storage, and
            lighting pieces. Select any object to inspect dimensions and timber
            finishes.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-col gap-6 border-b border-[#D8D1C5] pb-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex flex-wrap gap-5" role="tablist" aria-label="Category filter">
              {ATELIER_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "border-b pb-1 text-xs font-semibold tracking-[0.16em] uppercase transition-colors",
                    selectedCategory === category
                      ? "border-[#1D1B18] text-[#1D1B18]"
                      : "border-transparent text-[#77786F] hover:text-[#1D1B18]"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#77786F]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pieces..."
                  className="border border-[#D8D1C5] bg-[#FFFFFF] py-2 pr-8 pl-9 text-xs text-[#1D1B18] focus:border-[#1D1B18] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#77786F]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="border border-[#D8D1C5] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold tracking-wider text-[#1D1B18] uppercase focus:border-[#1D1B18] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
              </select>
            </div>
          </div>

          {/* Material Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-[10px] font-semibold tracking-[0.18em] text-[#77786F] uppercase">
              Material:
            </span>
            {MATERIAL_FILTERS.map((mat) => (
              <button
                key={mat}
                type="button"
                onClick={() => setSelectedMaterial(mat)}
                className={cn(
                  "px-3 py-1 text-[11px] font-medium transition-colors",
                  selectedMaterial === mat
                    ? "bg-[#1D1B18] text-[#F7F4EE]"
                    : "border border-[#D8D1C5] bg-[#FFFFFF] text-[#5C574F] hover:border-[#1D1B18]"
                )}
              >
                {mat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="tracking-[-0.02em] text-2xl text-[#1D1B18]">
              No matching pieces found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedMaterial("All Materials");
                setSearchQuery("");
              }}
              className="mt-5 border border-[#1D1B18] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#1D1B18] hover:text-[#F7F4EE]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => (
                <motion.article
                  key={product.id}
                  layout
                  initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                  animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.2) }}
                  className="group flex flex-col"
                >
                  <Link
                    href={`/demos/atelier-nord/products/${product.id}`}
                    className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE4]"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    {product.badge && (
                      <span className="absolute top-4 left-4 bg-[#F7F4EE]/92 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#1D1B18] uppercase">
                        {product.badge}
                      </span>
                    )}
                    <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-[#1D1B18]/90 px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F7F4EE] uppercase transition-transform duration-300 group-hover:translate-y-0">
                      <span>View Piece</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </Link>

                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#D8D1C5] pb-3">
                    <div>
                      <h2 className="tracking-[-0.02em] text-xl font-medium text-[#1D1B18]">
                        <Link
                          href={`/demos/atelier-nord/products/${product.id}`}
                          className="hover:underline"
                        >
                          {product.name}
                        </Link>
                      </h2>
                      <p className="mt-0.5 text-xs text-[#77786F]">
                        {product.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-medium text-[#1D1B18]">
                      {formatUsd(product.price)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      {product.finishes.map((f) => (
                        <span
                          key={f.name}
                          title={f.name}
                          className="h-3.5 w-3.5 rounded-full border border-[#C9C1B2]"
                          style={{ backgroundColor: f.hex }}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.16em] text-[#3A4637] uppercase underline decoration-[#C9D2B8] underline-offset-4 transition-colors hover:text-[#1D1B18]"
                    >
                      {addedId === product.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" /> Added
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" /> Add to Bag
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
