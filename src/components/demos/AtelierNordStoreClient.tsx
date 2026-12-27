"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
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

interface CartItem {
  key: string;
  product: AtelierProduct;
  finishName: string;
  finishHex: string;
  quantity: number;
}

type SortOption = "featured" | "price-asc" | "price-desc";

function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

const ROOM_CURATION = [
  {
    index: "01",
    role: "Centerpiece",
    product: ATELIER_PRODUCTS[1], // Lund Dining Table
  },
  {
    index: "02",
    role: "Architectural Storage",
    product: ATELIER_PRODUCTS[3], // Bergen Credenza
  },
  {
    index: "03",
    role: "Accent Seating",
    product: ATELIER_PRODUCTS[0], // Solis Lounge Chair
  },
];

export function AtelierNordStoreClient() {
  const prefersReduced = useReducedMotion();

  const [selectedCategory, setSelectedCategory] =
    useState<AtelierCategory>("All");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const [activeProduct, setActiveProduct] = useState<AtelierProduct | null>(
    null
  );
  const [modalFinishIndex, setModalFinishIndex] = useState(0);
  const [modalQty, setModalQty] = useState(1);

  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      key: `${ATELIER_PRODUCTS[0].id}-${ATELIER_PRODUCTS[0].finishes[0].name}`,
      product: ATELIER_PRODUCTS[0],
      finishName: ATELIER_PRODUCTS[0].finishes[0].name,
      finishHex: ATELIER_PRODUCTS[0].finishes[0].hex,
      quantity: 1,
    },
  ]);

  const [checkoutStep, setCheckoutStep] = useState<
    "bag" | "form" | "confirmed"
  >("bag");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = ATELIER_PRODUCTS.filter((p) => {
      const catOk =
        selectedCategory === "All" || p.category === selectedCategory;
      const searchOk =
        q === "" ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q);
      return catOk && searchOk;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  const totalItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [cartItems]
  );

  const freeShippingThreshold = 2500;
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  function openProductModal(product: AtelierProduct) {
    setActiveProduct(product);
    setModalFinishIndex(0);
    setModalQty(1);
  }

  function addToCart(product: AtelierProduct, finishIndex = 0, qty = 1) {
    const finish = product.finishes[finishIndex] ?? product.finishes[0];
    const key = `${product.id}-${finish.name}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          finishName: finish.name,
          finishHex: finish.hex,
          quantity: qty,
        },
      ];
    });

    setCheckoutStep("bag");
    setActiveProduct(null);
    setCartOpen(true);
  }

  function updateQuantity(key: string, delta: number) {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(key: string) {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }

  function handleCheckoutSubmit(e: React.FormEvent) {
    e.preventDefault();
    setCheckoutStep("confirmed");
    setCartItems([]);
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1D1B18]">
      {/* Minimal Top Utility Strip */}
      <div className="border-b border-[#D8D1C5] bg-[#1D1B18] px-4 py-2 text-[11px] tracking-[0.18em] text-[#E6E0D4] uppercase">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
          <Link
            href="/work/atelier-nord-furniture"
            className="inline-flex items-center gap-1.5 text-[#C9D2B8] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Portfolio Case Study
          </Link>
          <span className="hidden md:inline">
            Concept Storefront · White-Glove Delivery Over $2,500
          </span>
          <span className="text-[#C9D2B8]">Copenhagen · Est. Concept</span>
        </div>
      </div>

      {/* Architectural Hairline Header */}
      <header className="sticky top-0 z-40 border-b border-[#D8D1C5] bg-[#F7F4EE]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 sm:px-8">
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-[0.22em] text-[#1D1B18] uppercase"
          >
            Atelier Nord
          </a>

          <nav
            aria-label="Atelier Nord Navigation"
            className="hidden items-center gap-8 text-xs font-semibold tracking-[0.18em] text-[#5C574F] uppercase md:flex"
          >
            <a
              href="#collection"
              onClick={() => setSelectedCategory("All")}
              className="transition-colors hover:text-[#1D1B18]"
            >
              Collection
            </a>
            <a
              href="#lookbook"
              className="transition-colors hover:text-[#1D1B18]"
            >
              Lookbook
            </a>
            <a
              href="#craftsmanship"
              className="transition-colors hover:text-[#1D1B18]"
            >
              Materials
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search collection"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] text-[#1D1B18] uppercase transition-opacity hover:opacity-70"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
            </button>

            <span className="h-4 w-px bg-[#D8D1C5]" aria-hidden="true" />

            <button
              type="button"
              onClick={() => {
                setCheckoutStep("bag");
                setCartOpen(true);
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#1D1B18] uppercase transition-opacity hover:opacity-70"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>Bag ({totalItems})</span>
            </button>
          </div>
        </div>

        {/* Expandable Search */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-[#D8D1C5] bg-[#EFECE4]"
            >
              <div className="mx-auto flex max-w-[1400px] items-center gap-3 px-4 py-3.5 sm:px-8">
                <Search className="h-4 w-4 text-[#77786F]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pieces, oak, bouclé, ash..."
                  className="w-full bg-transparent text-sm text-[#1D1B18] placeholder:text-[#77786F] focus:outline-none"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-semibold tracking-wider text-[#5C574F] uppercase hover:text-[#1D1B18]"
                  >
                    Clear
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* FULL-BLEED ARCHITECTURAL HERO */}
      <section
        id="top"
        className="relative flex min-h-[82vh] items-end overflow-hidden border-b border-[#D8D1C5] bg-[#23211E]"
      >
        <Image
          src="/images/demos/atelier-nord/hero-living.jpg"
          alt="Sunlit Scandinavian minimalist living room with oak lounge chair and bouclé sofa"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1D1B18]/80 via-[#1D1B18]/25 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pb-14 sm:px-8 sm:pb-20">
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#E6E0D4] uppercase">
              01 — Autumn / Winter Architectural Living
            </p>
            <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F7F4EE] sm:text-6xl lg:text-[4.75rem] lg:leading-[1.02]">
              Sculpted in Oak &amp; Linen.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#E6E0D4]/90 sm:text-base">
              Quietly proportioned furniture crafted from FSC-certified European
              timber and unbleached Belgian flax. Designed for permanence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#collection"
                className="inline-flex items-center gap-3 border border-[#F7F4EE] bg-[#F7F4EE] px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#1D1B18] uppercase transition-colors hover:bg-transparent hover:text-[#F7F4EE]"
              >
                Explore Collection
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#lookbook"
                className="inline-flex items-center gap-2 border-b border-[#E6E0D4]/60 pb-1 text-xs font-semibold tracking-[0.18em] text-[#F7F4EE] uppercase transition-colors hover:border-[#F7F4EE]"
              >
                Shop the Room
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* EDITORIAL COLLECTION GALLERY (Architectural Hairline Grid) */}
      <section id="collection" className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 border-b border-[#D8D1C5] pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E755B] uppercase">
                02 — The Collection
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#1D1B18] sm:text-4xl">
                Objects for Quiet Spaces
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div
                role="tablist"
                aria-label="Filter furniture by category"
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
                        "border-b pb-1 text-xs font-semibold tracking-[0.16em] uppercase transition-colors",
                        active
                          ? "border-[#1D1B18] text-[#1D1B18]"
                          : "border-transparent text-[#77786F] hover:text-[#1D1B18]"
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort products"
                className="border-b border-[#D8D1C5] bg-transparent pb-1 text-xs font-semibold tracking-[0.14em] text-[#1D1B18] uppercase focus:border-[#1D1B18] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low–High</option>
                <option value="price-desc">Price: High–Low</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="border-b border-[#D8D1C5] py-20 text-center">
              <p className="font-serif text-2xl text-[#1D1B18]">
                No pieces match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="mt-5 border border-[#1D1B18] px-6 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#1D1B18] hover:text-[#F7F4EE]"
              >
                View All Pieces
              </button>
            </div>
          ) : (
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <article key={product.id} className="group flex flex-col">
                  {/* Edge-to-edge architectural frame */}
                  <button
                    type="button"
                    onClick={() => openProductModal(product)}
                    className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFECE4] text-left"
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

                    {/* Subtle hover bar */}
                    <div className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-between bg-[#1D1B18]/90 px-5 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F7F4EE] uppercase transition-transform duration-300 group-hover:translate-y-0">
                      <span>Inspect Piece</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </button>

                  {/* Hairline Footer Row */}
                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[#D8D1C5] pb-3">
                    <div>
                      <h3 className="font-serif text-xl font-medium text-[#1D1B18]">
                        <button
                          type="button"
                          onClick={() => openProductModal(product)}
                          className="text-left hover:opacity-75"
                        >
                          {product.name}
                        </button>
                      </h3>
                      <p className="mt-0.5 text-xs text-[#77786F]">
                        {product.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-medium text-[#1D1B18]">
                      {formatUsd(product.price)}
                    </span>
                  </div>

                  {/* Subtle Finishes & Quick Add */}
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
                      onClick={() => addToCart(product, 0, 1)}
                      className="text-[11px] font-semibold tracking-[0.16em] text-[#3A4637] uppercase underline decoration-[#C9D2B8] underline-offset-4 transition-colors hover:text-[#1D1B18]"
                    >
                      + Add to Bag
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SHOP THE ROOM — ARCHITECTURAL LOOKBOOK SPLIT */}
      <section
        id="lookbook"
        className="border-y border-[#D8D1C5] bg-[#EFECE4]"
      >
        <div className="mx-auto grid max-w-[1400px] lg:grid-cols-12">
          {/* Left: Full-bleed Interior Scene */}
          <div className="relative min-h-[420px] lg:col-span-7 lg:min-h-[680px]">
            <Image
              src="/images/demos/atelier-nord/lookbook-dining.jpg"
              alt="Minimalist Scandinavian dining room with solid ash table and travertine credenza"
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>

          {/* Right: Curated Room Breakdown */}
          <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-5 lg:p-14">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E755B] uppercase">
                03 — Architectural Lookbook
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#1D1B18] sm:text-4xl">
                The Copenhagen Dining Room
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C574F]">
                Warm limewash plaster meets kiln-dried Danish ash and smoked
                oak. Select any piece featured in this space to inspect finishes
                or add it to your bag.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[#D8D1C5] border-y border-[#D8D1C5]">
              {ROOM_CURATION.map((entry) => (
                <div
                  key={entry.index}
                  className="flex items-center justify-between gap-4 py-5"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-xs text-[#8E755B]">
                      {entry.index}
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.18em] text-[#77786F] uppercase">
                        {entry.role}
                      </p>
                      <button
                        type="button"
                        onClick={() => openProductModal(entry.product)}
                        className="mt-0.5 text-left font-serif text-lg font-medium text-[#1D1B18] hover:underline"
                      >
                        {entry.product.name}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-[#1D1B18]">
                      {formatUsd(entry.product.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => openProductModal(entry.product)}
                      aria-label={`Inspect ${entry.product.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1D1B18]/25 text-[#1D1B18] transition-colors hover:bg-[#1D1B18] hover:text-[#F7F4EE]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MATERIAL HONESTY — 3-COLUMN ARCHITECTURAL STRIP */}
      <section id="craftsmanship" className="py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E755B] uppercase">
              04 — Materiality
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#1D1B18] sm:text-4xl">
              Built to Gain Character Over Decades.
            </h2>
          </div>

          <div className="mt-12 grid divide-y divide-[#D8D1C5] border-y border-[#D8D1C5] md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              {
                num: "I",
                title: "FSC European Timber",
                body: "Slow-grown oak and ash selected for tight vertical grain, finished with breathable plant-based oils.",
              },
              {
                num: "II",
                title: "Belgian Flax & Wool",
                body: "Unbleached heavy-weave linen and tactile bouclé chosen for natural warmth and enduring structure.",
              },
              {
                num: "III",
                title: "Mortise & Tenon Joinery",
                body: "Traditional interlocking timber joints engineered for lifelong stability without exposed hardware.",
              },
            ].map((item) => (
              <div key={item.num} className="py-8 md:px-8 first:md:pl-0 last:md:pr-0">
                <span className="font-serif text-sm italic text-[#8E755B]">
                  {item.num}.
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#1D1B18]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C574F]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURAL FOOTER */}
      <footer className="bg-[#1D1B18] py-16 text-[#E6E0D4]">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 px-4 sm:px-8 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-2xl font-medium tracking-[0.2em] uppercase text-[#F7F4EE]">
              Atelier Nord
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#E6E0D4]/65">
              Concept E-Commerce Website designed &amp; engineered by Muhammad
              Ibrahim. All product photography and checkout interactions are for
              portfolio demonstration.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-semibold tracking-[0.16em] uppercase">
            <Link
              href="/work/atelier-nord-furniture"
              className="border border-[#E6E0D4]/30 px-5 py-3 text-[#F7F4EE] transition-colors hover:bg-white/10"
            >
              Read Case Study
            </Link>
            <Link
              href="/contact"
              className="bg-[#C9D2B8] px-5 py-3 text-[#1D1B18] transition-colors hover:bg-white"
            >
              Hire Muhammad Ibrahim
            </Link>
          </div>
        </div>
      </footer>

      {/* PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {activeProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
            onClick={() => setActiveProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="grid max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#F7F4EE] shadow-2xl md:grid-cols-2"
            >
              <div className="relative min-h-[320px] bg-[#EFECE4]">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 450px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-[#8E755B] uppercase">
                        {activeProduct.category}
                      </span>
                      <h2 className="mt-1 font-serif text-3xl font-medium text-[#1D1B18]">
                        {activeProduct.name}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveProduct(null)}
                      aria-label="Close product modal"
                      className="p-1 text-[#5C574F] hover:text-[#1D1B18]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <p className="mt-3 text-lg font-medium text-[#3A4637]">
                    {formatUsd(activeProduct.price)}
                  </p>

                  <p className="mt-5 text-sm leading-relaxed text-[#5C574F]">
                    {activeProduct.description}
                  </p>

                  <div className="mt-6 border-t border-[#D8D1C5] pt-5">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1D1B18] uppercase">
                      Finish —{" "}
                      <span className="font-normal text-[#5C574F]">
                        {activeProduct.finishes[modalFinishIndex]?.name}
                      </span>
                    </p>
                    <div className="mt-3 flex gap-3">
                      {activeProduct.finishes.map((f, idx) => (
                        <button
                          key={f.name}
                          type="button"
                          onClick={() => setModalFinishIndex(idx)}
                          aria-label={`Select ${f.name}`}
                          className={cn(
                            "flex h-7 w-7 items-center justify-center rounded-full border transition-transform",
                            modalFinishIndex === idx
                              ? "scale-110 border-[#1D1B18]"
                              : "border-[#C9C1B2]"
                          )}
                          style={{ backgroundColor: f.hex }}
                        >
                          {modalFinishIndex === idx && (
                            <Check className="h-3 w-3 text-white drop-shadow-xs" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 space-y-1.5 border-t border-[#D8D1C5] pt-4 text-xs text-[#5C574F]">
                    <p>
                      <strong className="text-[#1D1B18]">Dimensions:</strong>{" "}
                      {activeProduct.dimensions}
                    </p>
                    <p>
                      <strong className="text-[#1D1B18]">Materials:</strong>{" "}
                      {activeProduct.materials}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <div className="flex items-center border border-[#D8D1C5] bg-[#FFFFFF] px-2 py-1">
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2 text-[#5C574F] hover:text-[#1D1B18]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium">
                      {modalQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="p-2 text-[#5C574F] hover:text-[#1D1B18]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      addToCart(activeProduct, modalFinishIndex, modalQty)
                    }
                    className="flex-1 bg-[#1D1B18] py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#3A4637]"
                  >
                    Add to Bag · {formatUsd(activeProduct.price * modalQty)}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SLIDE-OVER SHOPPING BAG DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
            onClick={() => setCartOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col bg-[#F7F4EE] shadow-2xl"
              aria-label="Shopping Bag"
            >
              <div className="flex items-center justify-between border-b border-[#D8D1C5] px-6 py-5">
                <h2 className="font-serif text-xl font-medium text-[#1D1B18]">
                  {checkoutStep === "bag"
                    ? `Bag (${totalItems})`
                    : checkoutStep === "form"
                      ? "Concept Checkout"
                      : "Order Confirmed"}
                </h2>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close bag"
                  className="p-1 text-[#5C574F] hover:text-[#1D1B18]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {checkoutStep === "bag" && (
                <div className="border-b border-[#D8D1C5] bg-[#EFECE4] px-6 py-3.5">
                  <div className="flex items-center gap-2 text-xs text-[#1D1B18]">
                    <Truck className="h-4 w-4 text-[#3A4637]" />
                    {subtotal >= freeShippingThreshold ? (
                      <span>
                        Complimentary <strong>white-glove delivery</strong>{" "}
                        unlocked.
                      </span>
                    ) : (
                      <span>
                        Add{" "}
                        <strong>
                          {formatUsd(freeShippingThreshold - subtotal)}
                        </strong>{" "}
                        for complimentary delivery.
                      </span>
                    )}
                  </div>
                  <div className="mt-2 h-1 w-full bg-[#D8D1C5]">
                    <div
                      className="h-full bg-[#3A4637] transition-all duration-300"
                      style={{ width: `${shippingProgress}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex-1 overflow-y-auto p-6">
                {checkoutStep === "confirmed" ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <CheckCircle2 className="h-10 w-10 text-[#3A4637]" />
                    <h3 className="mt-4 font-serif text-2xl font-medium text-[#1D1B18]">
                      Thank you, {customerName || "Guest"}.
                    </h3>
                    <p className="mt-2 max-w-xs text-sm text-[#5C574F]">
                      Concept checkout complete. No payment was processed.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCartOpen(false);
                        setCheckoutStep("bag");
                      }}
                      className="mt-6 bg-[#1D1B18] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase"
                    >
                      Continue Browsing
                    </button>
                  </div>
                ) : checkoutStep === "form" ? (
                  <form
                    id="concept-checkout-form"
                    onSubmit={handleCheckoutSubmit}
                    className="space-y-4"
                  >
                    <p className="border border-[#D8D1C5] bg-[#EFECE4] p-3 text-xs text-[#5C574F]">
                      Portfolio Demo Notice: Simulated checkout only.
                    </p>
                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-[#1D1B18] uppercase">
                        Full Name
                      </label>
                      <input
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="mt-1.5 w-full border border-[#D8D1C5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-[#1D1B18] uppercase">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="mt-1.5 w-full border border-[#D8D1C5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-[#1D1B18] uppercase">
                        Delivery Address
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={shippingAddress}
                        onChange={(e) => setShippingAddress(e.target.value)}
                        placeholder="14 Nordic Way, Copenhagen"
                        className="mt-1.5 w-full border border-[#D8D1C5] bg-[#FFFFFF] px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </form>
                ) : cartItems.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <ShoppingBag className="h-9 w-9 text-[#8E755B]" />
                    <p className="mt-3 font-serif text-lg text-[#1D1B18]">
                      Your bag is empty
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-[#D8D1C5]">
                    {cartItems.map((item) => (
                      <div key={item.key} className="flex gap-4 py-4 first:pt-0">
                        <div className="relative h-24 w-20 shrink-0 bg-[#EFECE4]">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h4 className="font-serif text-base font-medium text-[#1D1B18]">
                                {item.product.name}
                              </h4>
                              <p className="mt-0.5 text-xs text-[#77786F]">
                                {item.finishName}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.product.name}`}
                              className="text-[#77786F] hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#D8D1C5] bg-white px-1.5 py-0.5">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, -1)}
                                className="p-1 text-[#5C574F]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-6 text-center text-xs font-medium">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.key, 1)}
                                className="p-1 text-[#5C574F]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-medium text-[#1D1B18]">
                              {formatUsd(item.product.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {cartItems.length > 0 && checkoutStep !== "confirmed" && (
                <div className="border-t border-[#D8D1C5] bg-[#FFFFFF] p-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#5C574F]">Subtotal</span>
                    <span className="text-lg font-medium text-[#1D1B18]">
                      {formatUsd(subtotal)}
                    </span>
                  </div>
                  {checkoutStep === "bag" ? (
                    <button
                      type="button"
                      onClick={() => setCheckoutStep("form")}
                      className="mt-4 w-full bg-[#1D1B18] py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F7F4EE] uppercase transition-colors hover:bg-[#3A4637]"
                    >
                      Proceed to Checkout
                    </button>
                  ) : (
                    <div className="mt-4 flex gap-3">
                      <button
                        type="button"
                        onClick={() => setCheckoutStep("bag")}
                        className="border border-[#D8D1C5] px-5 py-3 text-xs font-semibold tracking-wider uppercase"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        form="concept-checkout-form"
                        className="flex-1 bg-[#1D1B18] py-3 text-xs font-semibold tracking-[0.16em] text-[#F7F4EE] uppercase hover:bg-[#3A4637]"
                      >
                        Complete Order
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
